angular.module('gidModule.grid.helper', [
  'gidModule.service',
  'gidModule.griditem.helper',
  'ui.grid'
]).factory('gidGridHelper', [
  'gidService',
  'gidGridItemHelper',
  'uiGridConstants',
  function (gidService, gidGridItemHelper, uiGridConstants) {
    const INC_HEADER_HEIGHT = 60

    function getBaseGridOptions () {
      return {
        onRegisterApi: function (gridApi) { this.gridApi = gridApi },
        enableColumnResizing: false,
        enableSorting: false,
        fastWatch: true,
        enableHorizontalScrollbar: uiGridConstants.scrollbars.NEVER,
        enableVerticalScrollbar: uiGridConstants.scrollbars.NEVER,
        saveFocus: true,
        saveScroll: true,
        saveGroupingExpandedStates: false,
        enableTreeView: false,
        showTreeExpandNoChildren: false,
        showGridFooter: false,
        showColumnFooter: false,
        incHeaderHeight: INC_HEADER_HEIGHT,
        headerRowHeight: 36,
        showTreeRowHeader: false,
        gridMenuShowHideColumns: false,
        enableColumnMenus: false,
        rowIdentity: getRowId,
        getRowIdentity: getRowId,
        headerTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/header-template.html',
        category: [
          {
            name: 'None1',
            visible: false
          },
          {
            name: 'PREVIOUS',
            visible: true
          },
          {
            name: 'None2',
            visible: false
          },
          {
            name: 'CURRENT',
            visible: true
          },
          {
            name: 'None3',
            visible: false
          }
        ],
        columnDefs: [
          {
            field: 'surveyItemType',
            displayName: 'TYPE',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/surveyitemtype-cell-template.html',
            headerCellClass: 'gid-data-table-header-cell question-type',
            width: '9%',
            enableSorting: false,
            category: 'None1'
          },
          {
            field: 'surveyItem',
            displayName: 'QUESTIONS',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/surveyitem-cell-template.html',
            headerCellClass: 'gid-data-table-header-cell question-type',
            width: '*',
            enableSorting: false,
            category: 'None1'
          },
          {
            field: 'startN',
            displayName: 'n',
            type: 'number',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/start-n-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'gid-data-table-header-cell n-header-cell',
            width: '6%',
            minWidth: 50,
            enableSorting: false,
            category: 'Previous'
          },
          {
            field: 'startScore',
            type: 'number',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/start-score-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'gid-data-table-header-cell score-header-cell',
            width: '12%',
            minWidth: 50,
            visible: true,
            category: 'Previous'
          },
          {
            field: 'blank',
            displayName: '',
            cellClass: 'blank',
            headerCellClass: 'gid-data-table-header-cell',
            width: '2%',
            enableSorting: false,
            category: 'None2'
          },
          {
            field: 'endN',
            displayName: 'n',
            type: 'number',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/end-n-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'gid-data-table-header-cell n-header-cell',
            width: '6%',
            minWidth: 50,
            enableSorting: false,
            category: 'Current'
          },
          {
            field: 'endScore',
            type: 'number',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/end-score-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'gid-data-table-header-cell score-header-cell',
            width: '12%',
            minWidth: 50,
            visible: true,
            category: 'Current'
          },
          {
            field: 'scoreChange',
            displayName: 'CHANGE',
            type: 'number',
            cellTemplate: './components/widget/chart/greatest-increases-decreases/grid-templates/score-change-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'gid-data-table-header-cell n-header-cell',
            width: '12%',
            minWidth: 160,
            visible: true,
            category: 'None3'
          }
        ],
        data: []
      }
    }

    function handleGridsData (viewModel, data) {
      for (var i = 0, len = data.length; i < len; i++) {
        var gridItem = gidGridItemHelper.formatDataItem(viewModel, data[i])
        gidGridItemHelper.pushItemToGrid(viewModel, gridItem, i)
      }
    }

    function triggerDynamicSizing (viewModel, $scope) {
      const TABLE_SIZE = 5
      // Please adjust the heights in pixels if cosmetically the GID Table Changes
      var tableRowHeight = 30       // Height of each table row
      var tableHeaderHeight = 100  // The Column Header Height
      var tableTopTextHeight = 31   // The text that shows on top of the Table, above the Table Column Headers
      var increasersTableRows = 5
      var decreasersTableRows = 5

      var currentTableRow = TABLE_SIZE

      setDefaultTableAndWidget()

      function setDefaultTableAndWidget () {
        setTableHeight(currentTableRow)
        setWidgetHeight()
      }

      // Converts Table Row Count to Pixels Plus Table Header Height
      function tableRowToHeightPx (rowCount) {
        return rowCount * tableRowHeight + tableHeaderHeight
      }

      function setTableHeight (tableRowCount) {
        viewModel.incTableHeightSet = tableRowToHeightPx(tableRowCount)
        viewModel.decTableHeightSet = tableRowToHeightPx(tableRowCount) - INC_HEADER_HEIGHT
      }

      // Calculates & sets widget height based on Input
      function setWidgetHeight () {
        var gridHeight = 30         // Girdster Row Height
        var randomHeight = 4        // Random Padding that Shows Up

        var increasersTableHeightPx = tableRowToHeightPx(increasersTableRows)
        var decreasersTableHeightPx = tableRowToHeightPx(decreasersTableRows)

        viewModel.widgetLayout.rowSpan = Math.ceil((increasersTableHeightPx + decreasersTableHeightPx + tableTopTextHeight + randomHeight) / gridHeight)
      }
    }

    function getRowId (row) {
      return row.id
    }

    return {
      getBaseGridOptions: getBaseGridOptions,
      handleGridsData: handleGridsData,
      triggerDynamicSizing: triggerDynamicSizing,
      getRowId: getRowId
    }
  }
])
