angular.module('multi-service-window.service.module', []).factory('multiservicewindowservice', [
    function () {
        var currServiceSelections = [];
        var prevServiceSelections = [];

        return {
            currServiceSelections: currServiceSelections,
            prevServiceSelections: prevServiceSelections,
            GetServicesSelected: GetServicesSelected,
            GetPrevServicesSelected: GetPrevServicesSelected,
            GetSelectedServices: GetSelectedServices,
            AtLeastOneServiceSelected: AtLeastOneServiceSelected,
            ResetToPreviousSelections: ResetToPreviousSelections,
            UpdatePreviousSelectionToCurrent: UpdatePreviousSelectionToCurrent,
        }

        function GetServicesSelected() {
            var servicesSelected = GetSelectedServices(this.currServiceSelections);
            return servicesSelected;
        }

        function GetPrevServicesSelected() {
            var servicesSelected = GetSelectedServices(this.prevServiceSelections);
            return servicesSelected;
        }        

        function ResetToPreviousSelections()
        {
            this.currServiceSelections = angular.copy(this.prevServiceSelections);
        }

        function UpdatePreviousSelectionToCurrent()
        {
            this.prevServiceSelections = angular.copy(this.currServiceSelections);
        }

        function GetSelectedServices(servicesSelections)
        {
            var servicesSelected = [];
            angular.forEach(servicesSelections, function (svc) {
                if (svc.checked) {
                    var service =
                    {
                        'serviceId': svc.serviceId,
                        'serviceName': svc.serviceName,
                        'breakdownType': svc.breakoutType != null ? svc.breakoutType : "None",
                        'peerGroupId': svc.selectedPeergroup.peerGroupId,
                        'benchmarkName': svc.selectedPeergroup.name
                    }
                    servicesSelected.push(service);
                }
            });
            return servicesSelected;            
        }
        
        function AtLeastOneServiceSelected(servicesSelections) {
            var serviceSelected = GetSelectedServices(servicesSelections);
            if (serviceSelected.length > 0)
                return true;
            return false;
        }
    }]);