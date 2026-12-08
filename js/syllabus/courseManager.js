/* CareerPath AI Syllabus - Classes, Courses & Semesters Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.courses = {
    getClasses: function () { return SY.store.classes.slice(); },
    getClassById: function (id) { return SY.store.classes.find(function (c) { return c.id === id; }) || null; },
    getSemesters: function () { return SY.store.semesters.slice(); },
    getAll: function () { return SY.store.courses.slice(); },
    getById: function (id) { return SY.store.courses.find(function (c) { return c.id === id; }) || null; },
    getByLevel: function (level, stream) {
      return SY.store.courses.filter(function (c) {
        if (level && level !== 'all' && c.level !== level) return false;
        if (stream && stream !== 'all' && c.stream !== stream) return false;
        return true;
      });
    },
    addCourse: function (crs) {
      var ov = SY.getOverlay();
      ov.courses.push(crs);
      SY.saveOverlay(ov);
      SY.reload();
      return crs;
    },
    addClass: function (cls) {
      var ov = SY.getOverlay();
      ov.classes.push(cls);
      SY.saveOverlay(ov);
      SY.reload();
      return cls;
    },
    addSemester: function (sem) {
      var ov = SY.getOverlay();
      ov.semesters.push(sem);
      SY.saveOverlay(ov);
      SY.reload();
      return sem;
    }
  };
})(window);
