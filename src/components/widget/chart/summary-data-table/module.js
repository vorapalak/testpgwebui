'use strict'

angular.module('chart.summaryDataTable', [
  'ui.grid',
  'ui.grid.autoResize',
  'ui.grid.treeView',
  'chart.summaryDataTable.component',
  'summaryDataTableModule.service',
  'summaryDataTableModule.widget.helper',
  'summaryDataTableModule.grid.helper',
  'summaryDataTableModule.griditem.helper'
])
