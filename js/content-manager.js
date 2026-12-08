/* CareerPath AI - Complete Coverage Manager (Honest Verification & Coverage Rules) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function deduplicateTopicQuestions(questions) {
    var seen = {};
    var unique = [];
    var duplicates = [];
    questions.forEach(function (q) {
      var key = CP.storage.normalizeText(q.prompt && (q.prompt.en || q.prompt.te) ? q.prompt.en || q.prompt.te : '');
      if (key && seen[key]) {
        duplicates.push(q);
      } else {
        if (key) seen[key] = true;
        unique.push(q);
      }
    });
    return { unique: unique, duplicates: duplicates };
  }

  function evaluateTopic(topic, allQuestions) {
    var mapped = (allQuestions || []).filter(function (q) {
      return q.topicId === topic.id;
    });
    var dedup = deduplicateTopicQuestions(mapped);
    var unique = dedup.unique;
    var approved = unique.filter(function (q) {
      return q.verificationStatus === 'approved' && q.published !== false;
    });
    var required = Math.max(1, Number(topic.requiredMcqs || 1));
    var sourceAvailable = Boolean(topic.sourceAvailable);
    var sourceVerified = Boolean(topic.sourceVerified);
    var contentReviewed = Boolean(topic.contentReviewed);

    var status = 'pending_source';
    var coveragePct = 0;

    if (!sourceVerified) {
      status = 'pending_source';
      coveragePct = 0;
    } else if (approved.length >= required && contentReviewed) {
      status = 'complete';
      coveragePct = 100;
    } else {
      status = 'in_progress';
      var ratio = Math.min(0.85, approved.length / required);
      coveragePct = Math.round(ratio * 85 + (contentReviewed ? 10 : 0));
      if (coveragePct >= 100) coveragePct = 95;
    }

    return {
      topicId: topic.id,
      sourceAvailable: sourceAvailable,
      sourceVerified: sourceVerified,
      contentReviewed: contentReviewed,
      requiredMcqs: required,
      mcqsCreated: unique.length,
      mcqsVerified: approved.length,
      duplicateCount: dedup.duplicates.length,
      questionsPending: Math.max(0, required - approved.length),
      coveragePct: coveragePct,
      status: status,
      lastUpdated: topic.lastUpdated || 'N/A'
    };
  }

  function evaluateChapter(chapter, allTopics, allQuestions) {
    var topics = (allTopics || []).filter(function (t) {
      return t.chapterId === chapter.id;
    });
    var topicReports = topics.map(function (t) {
      return evaluateTopic(t, allQuestions);
    });

    var allParagraphs = [];
    (chapter.sections || []).forEach(function (sec) {
      (sec.paragraphs || []).forEach(function (p) {
        allParagraphs.push(p);
      });
    });

    var unverifiedParas = allParagraphs.filter(function (p) {
      return !p.sourceVerified;
    });

    var completeTopics = topicReports.filter(function (r) {
      return r.status === 'complete';
    });

    var isChapterComplete =
      Boolean(chapter.sourceVerified) &&
      allParagraphs.length > 0 &&
      unverifiedParas.length === 0 &&
      topicReports.length > 0 &&
      completeTopics.length === topicReports.length;

    var avgTopicPct = 0;
    if (topicReports.length > 0) {
      avgTopicPct = Math.round(
        topicReports.reduce(function (sum, r) {
          return sum + r.coveragePct;
        }, 0) / topicReports.length
      );
    }

    if (!isChapterComplete && avgTopicPct >= 100) {
      avgTopicPct = 95;
    }
    if (!chapter.sourceVerified && avgTopicPct > 30) {
      avgTopicPct = 25;
    }

    return {
      chapterId: chapter.id,
      sourceVerified: Boolean(chapter.sourceVerified),
      totalSections: (chapter.sections || []).length,
      totalParagraphs: allParagraphs.length,
      unverifiedParagraphs: unverifiedParas.length,
      totalTopics: topicReports.length,
      completeTopics: completeTopics.length,
      coveragePct: isChapterComplete ? 100 : avgTopicPct,
      isComplete: isChapterComplete,
      topicReports: topicReports
    };
  }

  function getCoverageSummary() {
    var store = CP.data.getStore();
    var chapters = store.chapters || [];
    var topics = store.topics || [];
    var questions = store.questions || [];

    var chapterReports = chapters.map(function (ch) {
      return evaluateChapter(ch, topics, questions);
    });
    var topicReports = topics.map(function (tp) {
      return evaluateTopic(tp, questions);
    });

    var dedupAll = deduplicateTopicQuestions(questions);
    var approvedQuestions = dedupAll.unique.filter(function (q) {
      return q.verificationStatus === 'approved';
    }).length;
    var pendingQuestions = dedupAll.unique.filter(function (q) {
      return q.verificationStatus === 'pending';
    }).length;
    var flaggedQuestions = dedupAll.unique.filter(function (q) {
      return q.verificationStatus === 'flagged';
    }).length;

    var verifiedChapters = chapterReports.filter(function (c) {
      return c.isComplete;
    }).length;

    var coveredTopics = topicReports.filter(function (t) {
      return t.status === 'complete';
    }).length;

    var missingItems = [];
    chapters.forEach(function (ch) {
      var rep = evaluateChapter(ch, topics, questions);
      if (!rep.sourceVerified) {
        missingItems.push({
          type: 'Chapter Source Unverified',
          id: ch.id,
          label: CP.lang.pick(ch.title)
        });
      } else if (rep.unverifiedParagraphs > 0) {
        missingItems.push({
          type: 'Unverified Paragraphs (' + rep.unverifiedParagraphs + ')',
          id: ch.id,
          label: CP.lang.pick(ch.title)
        });
      }
    });

    topics.forEach(function (tp) {
      var rep = evaluateTopic(tp, questions);
      if (rep.status !== 'complete') {
        missingItems.push({
          type: rep.sourceVerified ? 'Needs ' + rep.questionsPending + ' Verified MCQ(s)' : 'Topic Source Pending',
          id: tp.id,
          label: CP.lang.pick(tp.title)
        });
      }
    });

    var overallPct =
      topicReports.length > 0
        ? Math.round(
            topicReports.reduce(function (s, t) {
              return s + t.coveragePct;
            }, 0) / topicReports.length
          )
        : 0;
    if (coveredTopics < topicReports.length && overallPct >= 100) {
      overallPct = 95;
    }

    return {
      totalChapters: chapters.length,
      verifiedChapters: verifiedChapters,
      pendingChapters: chapters.length - verifiedChapters,
      totalTopics: topics.length,
      coveredTopics: coveredTopics,
      uncoveredTopics: topics.length - coveredTopics,
      totalQuestions: questions.length,
      approvedQuestions: approvedQuestions,
      pendingQuestions: pendingQuestions,
      flaggedQuestions: flaggedQuestions,
      duplicateQuestions: dedupAll.duplicates.length,
      overallCoveragePct: overallPct,
      chapterReports: chapterReports,
      topicReports: topicReports,
      missingItems: missingItems
    };
  }

  function getClassCoverage(classId) {
    var store = CP.data.getStore();
    var topics = (store.topics || []).filter(function (t) {
      return t.classId === classId;
    });
    if (topics.length === 0) return { pct: 0, topics: 0, complete: 0 };
    var reps = topics.map(function (t) {
      return evaluateTopic(t, store.questions || []);
    });
    var complete = reps.filter(function (r) {
      return r.status === 'complete';
    }).length;
    var avg = Math.round(
      reps.reduce(function (s, r) {
        return s + r.coveragePct;
      }, 0) / reps.length
    );
    if (complete < topics.length && avg >= 100) avg = 95;
    return { pct: avg, topics: topics.length, complete: complete };
  }

  CP.coverage = {
    evaluateTopic: evaluateTopic,
    evaluateChapter: evaluateChapter,
    getCoverageSummary: getCoverageSummary,
    getClassCoverage: getClassCoverage,
    deduplicateTopicQuestions: deduplicateTopicQuestions
  };
})(window);
