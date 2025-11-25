/**
 * Create the data table
 */
Highcharts.drawTable = function() {

  // user options
  var tableTop = 190,
    colWidth = 80,
    tableLeft = 20,
    rowHeight = 20,
    cellPadding = 2.5,
    valueDecimals = 1,
    valueSuffix = '';

  // internal variables
  var chart = this,
    series = chart.series,
    renderer = chart.renderer,
    cellLeft = tableLeft;

  // draw category labels row headers
  $.each(series, function(i, serie) {
    renderer.text(
        serie.name,
        cellLeft + cellPadding,
        tableTop + (i + 2) * rowHeight - cellPadding
      )
      .css({
        fontWeight: 'bold'
      })
      .add();


  });

  $.each(chart.xAxis[0].categories, function(categoryIndex, category) {
      console.log('in cat', category);
        cellLeft += colWidth;

        // Apply the header cell text
        renderer.text(
            category,
            cellLeft - cellPadding + colWidth,
            tableTop + rowHeight - cellPadding
          )
          .attr({
            align: 'right'
          })
          .css({

          })
          .add();
     

    //done with header now we populate down the column
    $.each(series, function(seriesIndex, serie) {
      // render headers first
   

      var dataPoint = null;

      //go into the data and find the point that matches this cell
      $.each(serie.data, function(dataIndex, point) {
        if (dataIndex == categoryIndex) {dataPoint = point.y}
      });

      renderer.text(
          Highcharts.numberFormat(dataPoint, valueDecimals) + valueSuffix,
          cellLeft + colWidth - cellPadding,
          tableTop + (seriesIndex + 2) * rowHeight - cellPadding
        )
        .attr({
          align: 'right'
        })
        .add();

      $.each(serie.data, function(dataIndex, point) { //in each row
        if (dataIndex == 0) {
          Highcharts.tableLine( // top
            renderer,
            tableLeft,
            tableTop + cellPadding,
            cellLeft + colWidth,
            tableTop + cellPadding
          );
          Highcharts.tableLine( // bottom
            renderer,
            tableLeft,
            tableTop + (serie.data.length + 1) * rowHeight + cellPadding,
            cellLeft + colWidth,
            tableTop + (serie.data.length + 1) * rowHeight + cellPadding
          );
        }
        // horizontal line
        Highcharts.tableLine(
          renderer,
          tableLeft,
          tableTop + dataIndex * rowHeight + rowHeight + cellPadding,
          cellLeft + colWidth,
          tableTop + dataIndex * rowHeight + rowHeight + cellPadding
        );
      });//en

      //Continue with series loop, draw vertical lines after every cate
      // vertical lines        
      if (seriesIndex == 0) { // left table border  
        Highcharts.tableLine(
          renderer,
          tableLeft,
          tableTop + cellPadding,
          tableLeft,
          tableTop + (serie.data.length + 1) * rowHeight + cellPadding
        );
      }

      Highcharts.tableLine(
        renderer,
        cellLeft,
        tableTop + cellPadding,
        cellLeft,
        tableTop + (serie.data.length + 1) * rowHeight + cellPadding
      );

      if (seriesIndex == series.length - 1) { // right table border    

        Highcharts.tableLine(
          renderer,
          cellLeft + colWidth,
          tableTop + cellPadding,
          cellLeft + colWidth,
          tableTop + (serie.data.length + 1) * rowHeight + cellPadding
        );
      }

      //ENd row formatting
    }); //end series loop

  }); //end column loop


};

/**
 * Draw a single line in the table
 */
Highcharts.tableLine = function(renderer, x1, y1, x2, y2) {
  renderer.path(['M', x1, y1, 'L', x2, y2])
    .attr({
      'stroke': 'silver',
      'stroke-width': 1
    })
    .add();
}

/**
 * Create the chart
 */
window.chart = new Highcharts.Chart({

  chart: {
    renderTo: 'container',

    events: {
      load: Highcharts.drawTable
    },
    borderWidth: 2
  },

  title: {
    text: 'Patient Engagement/Patient Centered Care – Attn Paid to Special Needs, ICU'
  },

  xAxis: {
    categories: ['2013 Q3', '2013 Q4', '2014 Q1', '2014 Q2', '2014 Q3', '2014 Q4', '2015 Q1', '2015 Q2']
  },

  yAxis: {
    title: {
      text: 'Unit Mean'
    }
  },

  legend: {
    y: -300,
    enabled: true
  },

  series: [{
      type: 'column',
      name: 'Unit A',
      color: '#046EB8',
      data: [89.5, 74.9, 84.5, 84.59, 85.68, 88.2, 75.9, 84.5]
    }, {
      type: 'column',
      name: 'Unit B',
      color: '#333333',
      data: [82.5, 86.4, 80.3, 83.5, 75.6, 88.7, 83.5, 88.2]
    }, {
      type: 'column',
      name: 'Unit C',
      color: '#46AC1A',
      data: [75.6, 88.7, 83.5, 88.2, 88.9, 84.5, 84.59, 89.5]
    }, {
      type: 'column',
      name: 'Unit D',
      color: '#F57F00',
      data: [75.3, 82.4, 89.5, 74.9, 84.5, 84.59, 85.68, 86.77]
    },

    {
      type: 'spline',
      color: '#F27D58',
      name: 'All Clients Mean',
      valueDecimals: 2,
      data: [76.2, 83.3, 90.4, 79.1, 85.4, 85.49, 86.58, 87.67],
      marker: {
        lineWidth: .8,
        lineColor: '#F27D58',
        fillColor: 'white'
      }
    }
  ]
});
