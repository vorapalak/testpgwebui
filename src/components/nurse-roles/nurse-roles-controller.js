angular.module('nurseRolesModule.controller', [
	'nurseRolesModule.service',
	'engagementNurseRolesApi'
]).controller('nurserolescontroller', [
	'$scope',
	'nurserolesservice',
	'$rootScope',
	'engagementNurseRolesApi',
	'$sessionStorage',
	'$q',
	function ($scope, nurserolesservice, $rootScope, engNurseRolesApi, $sessionStorage, $q) {
		var vm = this;

		getRoles();

		vm.setRole = function () {
			saveRole()
		}

		function saveRole() {
			nurserolesservice.nurseRoleSelected = vm.nurseRoleSelected;
			nurserolesservice.widgetTypeId = vm.npsWidgetTypeId;
			$rootScope.$broadcast('magnet-role-selection-changed', nurserolesservice);
		}

		$scope.$on('nsat-engagement-radial-scent-reset', function (event, nsatEngagementRadialScentService) {
			var roleToFind = nsatEngagementRadialScentService.prevRoleSelected;
			var widgetTypeId = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.widgetTypeId;
			if (typeof roleToFind !== 'undefined' && roleToFind !== null) {
				resetFieldRole(roleToFind, widgetTypeId);
			}
		}, true)

		$scope.$on('nsat-engagement-unit-perf-scent-reset', function (event, nsatEngagementUnitPerfScentService) {
			var roleToFind = nsatEngagementUnitPerfScentService.prevRoleSelected
			var widgetTypeId = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.widgetTypeId
			if (typeof roleToFind !== 'undefined' && roleToFind !== null) {
				resetFieldRole(roleToFind, widgetTypeId);
			}
		}, true)


		function resetFieldRole(roleToFind, widgetTypeId) {
			if (vm.npsWidgetTypeId == widgetTypeId) {
				vm.nurseRoleSelected = roleToFind;
				nurserolesservice.nurseRoleSelected = vm.nurseRoleSelected;
			}
		}

		function getExportRoles() {
			var clientIdFromSession = parseInt($sessionStorage.userProfile.clientId)
			var requestParameters = {
				'ClientId': clientIdFromSession
			};
			return $q(function (resolve) {
				engNurseRolesApi.query(requestParameters).$promise.then(function (data) {
					data = data.length > 0 ? data : [{ roleId: data.roleId, roleName: data.roleName }]
					vm.engagementRoles = data.map(function (obj) { return { roleName: obj.roleName.trim(), roleId: obj.roleId } })

					filterExportRoles();
					loadValues();
					resolve()
				})
			})
		}

		function filterExportRoles() {
			var toRemove = false;
			for (var i = 0; i < vm.engagementRoles.length; i++) {
				if (vm.engagementRoles[i].roleId == 1) {
					toRemove = true;
				}
				if ((vm.engagementRoles[i].roleId == 2 || vm.engagementRoles[i].roleId == 3) && toRemove == true) {
					vm.engagementRoles.splice(i, 1)
					i -= 1;
				}
			}
		}

		function loadValues() {
			var currentAttempt = 1;
			var _LIMIT = 5;
			while (!vm.engagementRoles && currentAttempt < _LIMIT) {
				currentAttempt += 1;
				setTimeout(function () {
					console.log('sleeping for 1000 milliseconds in loadValues, currentAttempt: ' + currentAttempt);
				}, 1000)
			}

			vm.nurseRoleSelected = vm.engagementRoles[0];
			nurserolesservice.engagementRoles = vm.engagementRoles;
			nurserolesservice.defaultRole = vm.nurseRoleSelected;
			nurserolesservice.widgetTypeId = vm.npsWidgetTypeId;
			nurserolesservice.nurseRoleSelected = vm.nurseRoleSelected;
			saveRole();
		}

		function getRoles() {
			if (vm.isExport == 'true') {
				getExportRoles();
			}
			else {
				vm.engagementRoles = vm.widgetDetail.nsEngRolesByClient;
				loadValues();
			}
		}
	}
])