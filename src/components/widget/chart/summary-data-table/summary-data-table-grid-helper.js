angular.module('summaryDataTableModule.grid.helper', [
  'summaryDataTableModule.service',
  'summaryDataTableModule.griditem.helper',
  'ui.grid'
]).factory('summaryDataTableGridHelper', [
  'summaryDataTableService',
  'summaryDataTableGridItemHelper',
  'uiGridConstants',
  function (summaryDataTableService, summaryDataTableGridItemHelper, uiGridConstants) {
    function getBaseGridOptions (benchmarkPeriodTooltip) {
      return {
        'enableColumnResizing': false,
        'enableSorting': true,
        'fastWatch': true,
        'enableHorizontalScrollbar': uiGridConstants.scrollbars.NEVER,
        'enableVerticalScrollbar': uiGridConstants.scrollbars.NEVER,
        'saveFocus': true,
        'saveScroll': true,
        'saveGroupingExpandedStates': true,
        'enableTreeView': true,
        'showTreeExpandNoChildren': false,
        'showGridFooter': false,
        'showColumnFooter': false,
        'headerRowHeight': 36,
        'showTreeRowHeader': false,
        'gridMenuShowHideColumns': false,
        'enableColumnMenus': false,
        'rowIdentity': getRowId,
        'getRowIdentity': getRowId,
        'columnDefs': [
          {
            field: 'surveyItem',
            cellTemplate: './components/widget/chart/summary-data-table/grid-templates/surveyitem-cell-template.html',
            headerCellClass: 'summary-data-table-header-cell question-type',
            width: '*',
            enableSorting: false
          },
          {
            field: 'nValue',
            displayName: 'n',
            type: 'number',
            cellTemplate: './components/widget/chart/summary-data-table/grid-templates/n-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'summary-data-table-header-cell n-header-cell',
            width: '6%',
            minWidth: 50,
            enableSorting: false
          },
          {
            field: 'previousValue',
            displayName: 'PREVIOUS',
            type: 'number',
            headerCellTemplate: './components/widget/chart/summary-data-table/grid-templates/value-header-template.html',
            cellTemplate: './components/widget/chart/summary-data-table/grid-templates/previous-value-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'summary-data-table-header-cell topbox-header-cell',
            width: '12%',
            minWidth: 160,
            visible: false
          },
          {
            field: 'currentValue',
            displayName: 'CURRENT',
            type: 'number',
            headerCellTemplate: './components/widget/chart/summary-data-table/grid-templates/value-header-template.html',
            cellTemplate: './components/widget/chart/summary-data-table/grid-templates/current-value-cell-template.html',
            cellClass: 'grid-align',
            headerCellClass: 'summary-data-table-header-cell topbox-header-cell',
            width: '12%',
            minWidth: 160,
            visible: false,
            headerTooltip: benchmarkPeriodTooltip
          },
          {
            field: 'delta',
            displayName: '',
            headerCellTemplate: './components/widget/chart/summary-data-table/grid-templates/delta-header-template.html',
            cellTemplate: './components/widget/chart/summary-data-table/grid-templates/delta-cell-template.html',
            headerCellClass: 'summary-data-table-header-cell',
            width: '3%',
            minWidth: 40,
            visible: false
          }
        ],
        data: []
      }
    }

    function handleGridsData (viewModel, data) {
      data.forEach(function (cahpsOrPgSection) {
        var gridItem = summaryDataTableGridItemHelper.formatDataItem(viewModel, cahpsOrPgSection)
        // Discard the item relative to the 'Global' section separator
        if (!summaryDataTableService.isCahpsGlobal(cahpsOrPgSection.surveyItemType)) {
          summaryDataTableGridItemHelper.pushItemToGrid(viewModel, gridItem)
        }
        cahpsOrPgSection.surveyItems.forEach(function (surveyItem) {
          gridItem = summaryDataTableGridItemHelper.formatDataItem(viewModel, surveyItem)
          summaryDataTableGridItemHelper.pushItemToGrid(viewModel, gridItem)
        })
      })
    }

    function resetGridSorting (gridApi, gridOptions) {
      gridOptions.columnDefs.forEach(function (columnDef) {
        columnDef.sort = {}
        gridApi.grid.sortColumn(columnDef, uiGridConstants.ASC)
        gridApi.core.notifyDataChange(uiGridConstants.dataChange.COLUMN)
      })
    }

    function triggerDynamicSizing (viewModel, $scope) {
      // Please adjust the heights in pixels if cosmetically the SDT Table Changes
      var tableRowHeight = 30       // Height of each table row
      var tableHeaderHeight = 100  // The Column Header Height
      var showHideButtonHeight = 51 // Show Hide Button Height(41) including padding(0) and margin(10)
      var tableTopTextHeight = 31   // The text that shows on top of the Table, above the Table Column Headers
      var twoTables = false
      var currentTableRowPg = 0
      var currentTableRowCahps = 0
      var defaultTableRowPg = 0
      var defaultTableRowCahps = 0

      // PG Row Counts
      viewModel.isFullParentRowPg = false
      currentTableRowPg = defaultTableRowPg = getDefaultTableRows('pg', viewModel.pgItemParentCount, viewModel.cahpsItemParentCount)

      // Cahps Row Counts
      viewModel.isFullParentRowCahps = false
      currentTableRowCahps = defaultTableRowCahps = getDefaultTableRows('cahps', viewModel.pgItemParentCount, viewModel.cahpsItemParentCount)

      setDefaultTableAndWidget()

      function setDefaultTableAndWidget () {
        // Set Caphs & PG table heights
        setTableHeight('pg', currentTableRowPg)
        setTableHeight('cahps', currentTableRowCahps)
        setWidgetHeight()
      }

      // Get Default Number of Rows
      function getDefaultTableRows (tableKind, pgItemParentCount, cahpsItemParentCount) {
        var defaultNumberOfRows = 0
        twoTables = (pgItemParentCount > 0 && cahpsItemParentCount > 0)
        if (tableKind === 'pg') {
          // Set Default Rows the Smaller Number
          if (twoTables) {
            defaultNumberOfRows = (pgItemParentCount > 5) ? 5 : pgItemParentCount
          } else {
            defaultNumberOfRows = (pgItemParentCount > 10) ? 10 : pgItemParentCount
          }
          viewModel.showExpandingPgCta = (defaultNumberOfRows !== pgItemParentCount)
        } else if (tableKind === 'cahps') {
          // Set Default Rows the Smaller Number
          if (twoTables) {
            defaultNumberOfRows = (cahpsItemParentCount > 5) ? 5 : cahpsItemParentCount
          } else {
            defaultNumberOfRows = (cahpsItemParentCount > 10) ? 10 : cahpsItemParentCount
          }
          viewModel.showExpandingCahpsCta = (defaultNumberOfRows !== cahpsItemParentCount)
        }
        return defaultNumberOfRows
      }

      viewModel.changeTableRowCount = function (tableKind, tableSize) {
        if (tableKind === 'pg') {
          if (tableSize === 'full') {
            viewModel.isFullParentRowPg = true
            currentTableRowPg += (viewModel.pgItemParentCount - defaultTableRowPg)
          } else if (tableSize === 'minimum') {
            viewModel.isFullParentRowPg = false
            viewModel.pgGridApi.treeBase.collapseAllRows()
            currentTableRowPg = defaultTableRowPg
          }
          setTableHeight('pg', currentTableRowPg)
        } else if (tableKind === 'cahps') {
          if (tableSize === 'full') {
            viewModel.isFullParentRowCahps = true
            currentTableRowCahps += (viewModel.cahpsItemParentCount - defaultTableRowCahps)
          } else if (tableSize === 'minimum') {
            viewModel.isFullParentRowCahps = false
            viewModel.cahpsGridApi.treeBase.collapseAllRows()
            currentTableRowCahps = defaultTableRowCahps
          }
          setTableHeight('cahps', currentTableRowCahps)
        }
        setWidgetHeight()
      }

      // Converts Table Row Count to Pixels Plus Table Header Height
      function tableRowToHeightPx (rowCount) {
        return rowCount * tableRowHeight + tableHeaderHeight
      }

      function setTableHeight (tableKind, tableRowCount) {
        // Set Caphs & PG table heights
        if (tableKind === 'pg') {
          viewModel.customTableHeightPgSet = tableRowToHeightPx(tableRowCount)
        } else if (tableKind === 'cahps') {
          viewModel.customTableHeightCahpsSet = tableRowToHeightPx(tableRowCount)
        }
      }

      // Calculates & sets widget height based on Input
      function setWidgetHeight () {
        var widgetHeaderHeight = 40 // This is the WIDGET Header height, NOT the Table itselfs height
        var gridHeight = 30         // Girdster Row Height
        var randomHeight = 4        // Random Padding that Shows Up
        var pgTableHeightPx = 0
        var cahpsTableHeightPx = 0
        var isShowHideButtonHeight = 0

        if (currentTableRowPg) {
          isShowHideButtonHeight = (viewModel.showExpandingPgCta) ? showHideButtonHeight : 0
          pgTableHeightPx = tableRowToHeightPx(currentTableRowPg) + isShowHideButtonHeight
        }

        if (currentTableRowCahps) {
          isShowHideButtonHeight = (viewModel.showExpandingCahpsCta) ? showHideButtonHeight : 0
          cahpsTableHeightPx = tableRowToHeightPx(currentTableRowCahps) + isShowHideButtonHeight
        }

        viewModel.widgetLayout.rowSpan = Math.ceil((pgTableHeightPx + cahpsTableHeightPx + tableTopTextHeight + widgetHeaderHeight + randomHeight) / gridHeight)
      }

      // Expand And Collapse Listeners
      viewModel.pgGridApi.treeBase.on.rowExpanded($scope, function (itemTriggered) {
        triggerExpandCollapse(itemTriggered, 'expand', 'pg')
      })

      viewModel.pgGridApi.treeBase.on.rowCollapsed($scope, function (itemTriggered) {
        triggerExpandCollapse(itemTriggered, 'collapse', 'pg')
      })

      viewModel.cahpsGridApi.treeBase.on.rowExpanded($scope, function (itemTriggered) {
        triggerExpandCollapse(itemTriggered, 'expand', 'cahps')
      })

      viewModel.cahpsGridApi.treeBase.on.rowCollapsed($scope, function (itemTriggered) {
        triggerExpandCollapse(itemTriggered, 'collapse', 'cahps')
      })

      function triggerExpandCollapse (itemTriggered, triggerType, tableType) {
        var additionalRowCount = itemTriggered.entity.childrenCount
        if (tableType === 'pg') {
          if (triggerType === 'expand') {
            currentTableRowPg = currentTableRowPg + additionalRowCount
          } else if (triggerType === 'collapse') {
            currentTableRowPg = currentTableRowPg - additionalRowCount
          }
          setTableHeight('pg', currentTableRowPg)
        } else if (tableType === 'cahps') {
          if (triggerType === 'expand') {
            currentTableRowCahps = currentTableRowCahps + additionalRowCount
          } else if (triggerType === 'collapse') {
            currentTableRowCahps = currentTableRowCahps - additionalRowCount
          }
          setTableHeight('cahps', currentTableRowCahps)
        }
        setWidgetHeight()
      }
    }

    function getRowId (row) {
      return row.id
    }

    return {
      getBaseGridOptions: getBaseGridOptions,
      handleGridsData: handleGridsData,
      resetGridSorting: resetGridSorting,
      triggerDynamicSizing: triggerDynamicSizing
    }
  }
])
