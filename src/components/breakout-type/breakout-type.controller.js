angular.module('breakoutType.controller.module', ['breakout.service.module', 'userProfileModule'
]).controller('breakoutTypeController', [
  '$scope',
  '$sessionStorage',
  'breakoutService',
  'pxUnitPerfScentService',
  '_',
  function ($scope, $sessionStorage, breakoutService, pxUnitPerfScentService, _) {
   var selectedService = _.find($sessionStorage.userProfile.services, function (item) {
		return item.serviceId });
	var vm = this;
	vm.services = $sessionStorage.userProfile.servicesDefaults;
    vm.handleBreakoutChange = handleBreakoutChange;
	vm.breakoutTypes = breakoutService.getBreakoutTypes();
	vm.disableSite = false
	vm.disableUnit = false
	vm.serviceId = selectedService.serviceId
	breakoutService.defaultBreakoutType = _.find(vm.services, {'serviceId': vm.serviceId}).defaultBreakoutType;

	if (vm.component != 'pxunitperformance') {
		vm.component = 'default';
		vm.disableSite = selectedService.disableSite
		vm.disableUnit = selectedService.disableUnit
	}

	if (angular.isUndefined(vm.vertical))
		vm.vertical = 'true';


	setBreakoutType(breakoutService.defaultBreakoutType);

		function handleBreakoutChange(breakoutType) {
			$scope.$emit('breakout-type-selection-changed', breakoutType);
		}

		$scope.$on('service-selection-changed', function (event, breakoutType, selectedService) {
			vm.serviceId = selectedService.serviceId
			setBreakoutType(breakoutType)
			if (vm.component != 'pxunitperformance') {
            	vm.disableSite = selectedService.disableSite
				vm.disableUnit = selectedService.disableUnit
			}
		})

		 $scope.$on('px-unit-perf-service-selection-changed', function (event, service, breakoutType) {
			vm.serviceId = selectedService.serviceId
			setBreakoutType(breakoutType)
			if (vm.component != 'pxunitperformance') {
            	vm.disableSite = selectedService.disableSite
				vm.disableUnit = selectedService.disableUnit
			}
		 })

		function setBreakoutType(breakoutType) {
			var typeId = breakoutService.getBreakoutTypeIdForLabel(breakoutType);

			if (vm.component == 'pxunitperformance') {
				checkDisabled();
				if (vm.disableSite == true && vm.disableUnit == true) {
					vm.selectedType = 0;
				}
				else if (vm.disableSite == false && vm.disableUnit == true) {
					vm.selectedType = 2;
				}
				else if (vm.disableSite == true && vm.disableUnit == false) {
					vm.selectedType = 1;
				}
				else {
					vm.selectedType = typeId;
				}
			}

			else {
				vm.selectedType = typeId;
			}
			if (vm.disableSite != vm.disableUnit) {
				vm.disableUnit = false;
				vm.disableSite = false;
			}
		}

		function checkDisabled () {
			var selectedService = _.find($sessionStorage.userProfile.servicesDefaults, { 'serviceId': vm.serviceId });
			if (selectedService.npsSites.length == 0) {
				vm.disableSite = true;
			}
			else {
				vm.disableSite = false;
			}
			if (selectedService.npsUnits.length == 0) {
				vm.disableUnit = true;
			}
			else {
				vm.disableUnit = false;
			}
		}
 	}
])