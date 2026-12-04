/* 宿主身份入口。当前课件没有按身份提交的业务，登录函数留给未来的主动操作调用。 */
(function () {
  'use strict';

  var student = null;
  var snapshotKey;
  var generation = 0;
  var pending = null;

  function lessonRoot() {
    var url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    if (!url.pathname.endsWith('/') && !/\.html?$/i.test(url.pathname)) {
      url.pathname += '/';
    }
    return new URL('./', url);
  }

  function identityUrl() {
    return new URL('_identity', lessonRoot()).href;
  }

  function readStudent(value) {
    if (!value || typeof value !== 'object') return null;
    var candidate = Object.prototype.hasOwnProperty.call(value, 'student') ? value.student : value;
    return candidate && typeof candidate === 'object' && candidate.studentId ? candidate : null;
  }

  function identityKey(value) {
    if (!value) return 'null';
    return JSON.stringify([
      value.kind, value.studentId, value.name, value.schoolId,
      value.classId, value.className, value.studentNumber, value.group
    ]);
  }

  function refreshStudent() {
    var current = ++generation;
    if (pending) pending.abort();
    var controller = new AbortController();
    pending = controller;
    student = null;
    return fetch(identityUrl(), { credentials: 'same-origin', signal: controller.signal })
      .then(function (response) {
        if (!response.ok) throw new Error('身份读取失败');
        return response.json();
      })
      .then(function (body) {
        if (current === generation) student = readStudent(body);
        return current === generation ? student : null;
      })
      .catch(function () { return null; })
      .finally(function () {
        if (current === generation) pending = null;
      });
  }

  function requestLogin() {
    if (student) return true;
    if (window.frameElement) {
      window.frameElement.dispatchEvent(new CustomEvent('rdfz:lesson-identity'));
    }
    return false;
  }

  window.addEventListener('message', function (event) {
    if (event.source !== window.parent || event.origin !== window.location.origin) return;
    var data = event.data;
    if (!data || data.type !== 'rdfz:lesson-identity-changed') return;
    var nextKey = identityKey(data.student);
    if (nextKey === snapshotKey) return;
    snapshotKey = nextKey;
    refreshStudent();
  });

  window.GEO_IDENTITY = {
    getStudent: function () { return student; },
    refreshStudent: refreshStudent,
    requestLogin: requestLogin
  };

  refreshStudent();
})();
