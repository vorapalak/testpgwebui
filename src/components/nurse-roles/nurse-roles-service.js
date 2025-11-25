'use strict'

angular.module('nurseRolesModule.service', []).factory('nurserolesservice', [
  function () {
    var nurserolesservice = {}

    nurserolesservice.resetSelection = function () {
      nurserolesservice.roleList = null
      nurserolesservice.nurseRoleSelected = null
      nurserolesservice.widgetTypeId = null
      nurserolesservice.nsEngHierarchyTypeKey = 0
    }

    return nurserolesservice
  }]);