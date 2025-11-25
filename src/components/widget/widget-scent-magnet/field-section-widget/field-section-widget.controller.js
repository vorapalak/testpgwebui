'use strict'

angular.module('fieldSectionWidget.controller.module', [])
.controller('fieldSectionWidgetController', [function () {
  this.change = function () {
    this.onChange({selected: this.selected})
  }
}])
