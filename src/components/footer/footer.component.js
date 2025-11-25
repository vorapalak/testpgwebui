angular.module('footerModule.component', [])
.component('pgoFooter', {
  templateUrl: './components/footer/footer.html',
  controller: ['licenseAgreementFactory','$scope', function (licenseAgreementFactory,$scope) {
    this.openEulaModal = openEulaModal

    function openEulaModal () {
      licenseAgreementFactory.openModalView()      
    }
    $scope.date = new Date();
  }]
})
