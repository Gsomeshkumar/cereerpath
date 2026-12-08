/* CareerPath AI - Transparent Rule-Based Recommendation Engine (Not Real AI) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function evaluate(profile) {
    var data = CP.wnData.getData();
    var pathways = (data.careerOptions && data.careerOptions.pathways) || [];
    var userSkills = (profile.existingSkills || []).map(function (s) { return s.toLowerCase(); });
    var interests = (profile.interests || []).join(' ').toLowerCase();
    var field = (profile.preferredField || '').toLowerCase();
    var sector = (profile.sector || 'either').toLowerCase();
    var budget = (profile.budget || '').toLowerCase();

    var scored = pathways.map(function (p) {
      var score = 45;
      var reasons = [];

      if (sector !== 'either') {
        if (p.sector === sector || p.sector === 'both') {
          score += 20;
          reasons.push('Matches your ' + sector + ' sector preference');
        } else {
          score -= 10;
        }
      }

      if (field && (p.category.indexOf(field) !== -1 || (p.title.en || '').toLowerCase().indexOf(field) !== -1 || field.indexOf(p.category) !== -1)) {
        score += 20;
        reasons.push('Aligns with your preferred field (' + profile.preferredField + ')');
      }

      var matchedSkills = [];
      var missingSkills = [];
      (p.requiredSkills || []).forEach(function (req) {
        if (userSkills.indexOf(req.toLowerCase()) !== -1) matchedSkills.push(req);
        else missingSkills.push(req);
      });
      if (matchedSkills.length) {
        score += Math.min(20, matchedSkills.length * 6);
        reasons.push('You already have ' + matchedSkills.length + ' required skill(s): ' + matchedSkills.join(', '));
      }

      if (interests && (p.jobOpportunities.toLowerCase().indexOf(interests.split(',')[0].trim()) !== -1)) {
        score += 10;
        reasons.push('Connects directly to your stated interests');
      }

      if (budget === 'low' && (p.estimatedCost || '').toLowerCase().indexOf('low') !== -1) {
        score += 8;
        reasons.push('Fits a low/affordable budget preference');
      }

      if (!reasons.length) {
        reasons.push('Broadly accessible alternative route from ' + (profile.completedQual || profile.currentLevel));
      }

      return {
        pathway: p,
        matchPct: Math.max(35, Math.min(98, score)),
        reasons: reasons,
        matchedSkills: matchedSkills,
        missingSkills: missingSkills,
        suggestedAction: missingSkills.length
          ? 'Start by building: ' + missingSkills.slice(0, 2).join(' & ') + ' and verifying eligibility.'
          : 'Your skills match well — build 2 portfolio projects or attempt relevant mock tests.'
      };
    });

    scored.sort(function (a, b) { return b.matchPct - a.matchPct; });
    return scored.slice(0, 5);
  }

  CP.wnRecommender = {
    evaluate: evaluate
  };
})(window);
