// Constants
const CHART_WIDTH = 1186;
const CHART_HEIGHT = 410;
const MARGIN = { left: 50, bottom: 40, top: 20, right: 20 };
const ANIMATION_DURATION = 750;

const METRIC_LABELS = {
  cups_sold: "Cups Sold",
  avg_price: "Average Price"
};

// Create tooltip
const tooltip = d3.select("body").append("div")
  .attr("id", "tooltip")
  .style("opacity", 0);

setup();

function setup() {
  d3.select("#dataset").on("change", changeData);
  d3.select("#metric").on("change", changeData);
  changeData();
}

function changeData() {
  const dataset = d3.select("#dataset").property("value");
  const metric = d3.select("#metric").property("value");

  d3.csv("../data/" + dataset).then(data => {
    const parsed = data.map(d => ({
      day: +d.day,
      cups_sold: +d.cups_sold,
      avg_price: +d.avg_price,
      day_type: d.day_type
    }));
    update(parsed, metric);
  });
}

function update(data, metric) {
  updateHistogramChart(data, metric);
  updateLineChart(data, metric);
  updateStackedAreaChart(data);
  updateScatterPlot(data);
}

// Histogram
function updateHistogramChart(data, metric) {
  let svg = d3.select("#Histogram-div").select("svg");
  
  if (svg.empty()) {
    svg = d3.select("#Histogram-div")
      .append("svg")
      .attr("width", CHART_WIDTH)
      .attr("height", CHART_HEIGHT);
  }

  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d[metric]))
    .nice()
    .range([MARGIN.left, CHART_WIDTH - MARGIN.right]);

  const bins = d3.bin()
    .domain(x.domain())
    .thresholds(20)
    (data.map(d => d[metric]));

  const y = d3.scaleLinear()
    .domain([0, d3.max(bins, d => d.length)]).nice()
    .range([CHART_HEIGHT - MARGIN.bottom, MARGIN.top]);

  // Update bars with transition
  let barGroup = svg.select(".bar-group");
  if (barGroup.empty()) {
    barGroup = svg.append("g").attr("class", "bar-group");
  }

  const bars = barGroup.selectAll("rect")
    .data(bins);

  bars.join(
    enter => enter.append("rect")
      .attr("x", d => x(d.x0) + 1)
      .attr("y", y(0))
      .attr("width", d => Math.max(0, x(d.x1) - x(d.x0) - 1))
      .attr("height", 0)
      .attr("fill", "SaddleBrown")
      .on("mouseover", function(event, d) {
        tooltip.transition()
          .duration(200)
          .style("opacity", 0.9);
        tooltip.html(`${METRIC_LABELS[metric]} Range: ${d.x0.toFixed(1)} - ${d.x1.toFixed(1)}<br/>Frequency: ${d.length}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        tooltip.transition()
          .duration(500)
          .style("opacity", 0);
      })
      .call(enter => enter.transition()
        .duration(ANIMATION_DURATION)
        .attr("y", d => y(d.length))
        .attr("height", d => y(0) - y(d.length))),
    update => update
      .on("mouseover", function(event, d) {
        tooltip.transition()
          .duration(200)
          .style("opacity", 0.9);
        tooltip.html(`${METRIC_LABELS[metric]} Range: ${d.x0.toFixed(1)} - ${d.x1.toFixed(1)}<br/>Frequency: ${d.length}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        tooltip.transition()
          .duration(500)
          .style("opacity", 0);
      })
      .call(update => update.transition()
        .duration(ANIMATION_DURATION)
        .attr("x", d => x(d.x0) + 1)
        .attr("y", d => y(d.length))
        .attr("width", d => Math.max(0, x(d.x1) - x(d.x0) - 1))
        .attr("height", d => y(0) - y(d.length))),
    exit => exit.call(exit => exit.transition()
      .duration(ANIMATION_DURATION)
      .attr("y", y(0))
      .attr("height", 0)
      .remove())
  );

  // Update axes
  let xAxis = svg.select(".x-axis");
  if (xAxis.empty()) {
    xAxis = svg.append("g")
      .attr("class", "x-axis")
      .attr("transform", `translate(0,${CHART_HEIGHT - MARGIN.bottom})`);
  }
  xAxis.transition().duration(ANIMATION_DURATION).call(d3.axisBottom(x));

  let yAxis = svg.select(".y-axis");
  if (yAxis.empty()) {
    yAxis = svg.append("g")
      .attr("class", "y-axis")
      .attr("transform", `translate(${MARGIN.left},0)`);
  }
  yAxis.transition().duration(ANIMATION_DURATION).call(d3.axisLeft(y));

  // Update labels
  let xLabel = svg.select(".x-label");
  if (xLabel.empty()) {
    xLabel = svg.append("text")
      .attr("class", "x-label")
      .attr("x", CHART_WIDTH / 2)
      .attr("y", CHART_HEIGHT - 5)
      .attr("text-anchor", "middle");
  }
  xLabel.text(METRIC_LABELS[metric]);

  let yLabel = svg.select(".y-label");
  if (yLabel.empty()) {
    yLabel = svg.append("text")
      .attr("class", "y-label")
      .attr("transform", "rotate(-90)")
      .attr("x", -CHART_HEIGHT / 2)
      .attr("y", 15)
      .attr("text-anchor", "middle")
      .text("Frequency");
  }

}

// Line Chart
function updateLineChart(data, metric) {
  let svg = d3.select("#Linechart-div").select("svg");
  
  if (svg.empty()) {
    svg = d3.select("#Linechart-div")
      .append("svg")
      .attr("width", CHART_WIDTH)
      .attr("height", CHART_HEIGHT);
  }

  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.day))
    .range([MARGIN.left, CHART_WIDTH - MARGIN.right]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d[metric])]).nice()
    .range([CHART_HEIGHT - MARGIN.bottom, MARGIN.top]);

  const line = d3.line()
    .x(d => x(d.day))
    .y(d => y(d[metric]));

  // Update line with transition
  let linePath = svg.select(".line-chart");
  if (linePath.empty()) {
    linePath = svg.append("path")
      .attr("class", "line-chart")
      .style("fill", "none")
      .style("stroke", "Peru")
      .style("stroke-width", 2);
  }
  
  linePath
    .datum(data)
    .transition()
    .duration(ANIMATION_DURATION)
    .attr("d", line);

  // Add invisible circles for hover interaction
  const hoverCircles = svg.selectAll(".hover-circle")
    .data(data);

  hoverCircles.join(
    enter => enter.append("circle")
      .attr("class", "hover-circle")
      .attr("cx", d => x(d.day))
      .attr("cy", d => y(d[metric]))
      .attr("r", 6)
      .style("fill", "transparent")
      .style("stroke", "none")
      .on("mouseover", function(event, d) {
        d3.select(this).style("fill", "steelblue").style("opacity", 0.7);
        tooltip.transition()
          .duration(50)
          .style("opacity", 0.9);
        tooltip.html(`Day: ${d.day}<br/>${METRIC_LABELS[metric]}: ${d[metric]}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        d3.select(this).style("fill", "transparent");
        tooltip.transition()
          .duration(300)
          .style("opacity", 0);
      }),
    update => update
      .on("mouseover", function(event, d) {
        d3.select(this).style("fill", "steelblue").style("opacity", 0.7);
        tooltip.transition()
          .duration(50)
          .style("opacity", 0.9);
        tooltip.html(`Day: ${d.day}<br/>${METRIC_LABELS[metric]}: ${d[metric]}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        d3.select(this).style("fill", "transparent");
        tooltip.transition()
          .duration(300)
          .style("opacity", 0);
      })
      .call(update => update.transition()
        .duration(ANIMATION_DURATION)
        .attr("cx", d => x(d.day))
        .attr("cy", d => y(d[metric]))),
    exit => exit.remove()
  );

  // Update axes
  let xAxis = svg.select(".x-axis");
  if (xAxis.empty()) {
    xAxis = svg.append("g")
      .attr("class", "x-axis")
      .attr("transform", `translate(0,${CHART_HEIGHT - MARGIN.bottom})`);
  }
  xAxis.transition().duration(ANIMATION_DURATION).call(d3.axisBottom(x));

  let yAxis = svg.select(".y-axis");
  if (yAxis.empty()) {
    yAxis = svg.append("g")
      .attr("class", "y-axis")
      .attr("transform", `translate(${MARGIN.left},0)`);
  }
  yAxis.transition().duration(ANIMATION_DURATION).call(d3.axisLeft(y));

  // Update labels
  let xLabel = svg.select(".x-label");
  if (xLabel.empty()) {
    xLabel = svg.append("text")
      .attr("class", "x-label")
      .attr("x", CHART_WIDTH / 2)
      .attr("y", CHART_HEIGHT - 5)
      .attr("text-anchor", "middle")
      .text("Day");
  }

  let yLabel = svg.select(".y-label");
  if (yLabel.empty()) {
    yLabel = svg.append("text")
      .attr("class", "y-label")
      .attr("transform", "rotate(-90)")
      .attr("x", -CHART_HEIGHT / 2)
      .attr("y", 15)
      .attr("text-anchor", "middle");
  }
  yLabel.text(METRIC_LABELS[metric]);

}

// Stacked Area
function updateStackedAreaChart(data) {
  let svg = d3.select("#StackedArea-div").select("svg");
  
  if (svg.empty()) {
    svg = d3.select("#StackedArea-div")
      .append("svg")
      .attr("width", CHART_WIDTH)
      .attr("height", CHART_HEIGHT);
  }

  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.day))
    .range([MARGIN.left, CHART_WIDTH - MARGIN.right]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.cups_sold + d.avg_price)]).nice()
    .range([CHART_HEIGHT - MARGIN.bottom, MARGIN.top]);

  const stack = d3.stack()
    .keys(["cups_sold", "avg_price"]);

  const series = stack(data);

  const area = d3.area()
    .x(d => x(d.data.day))
    .y0(d => y(d[0]))
    .y1(d => y(d[1]));

  // Update areas with transition
  const areas = svg.selectAll(".area-path")
    .data(series);

  areas.join(
    enter => enter.append("path")
      .attr("class", "area-path")
      .attr("fill", (d, i) => i === 0 ? "BurlyWood" : "Sienna")
      .attr("opacity", 0.7)
      .attr("d", area)
      .style("opacity", 0)
      .call(enter => enter.transition()
        .duration(ANIMATION_DURATION)
        .style("opacity", 0.7)),
    update => update.call(update => update.transition()
      .duration(ANIMATION_DURATION)
      .attr("d", area)),
    exit => exit.call(exit => exit.transition()
      .duration(ANIMATION_DURATION)
      .style("opacity", 0)
      .remove())
  );

  // Add invisible circles for hover interaction on stacked area
  const areaHoverCircles = svg.selectAll(".area-hover-circle")
    .data(data);

  areaHoverCircles.join(
    enter => enter.append("circle")
      .attr("class", "area-hover-circle")
      .attr("cx", d => x(d.day))
      .attr("cy", d => y(d.cups_sold + d.avg_price / 2))
      .attr("r", 8)
      .style("fill", "transparent")
      .style("stroke", "none")
      .on("mouseover", function(event, d) {
        d3.select(this).style("fill", "black").style("opacity", 0.3);
        tooltip.transition()
          .duration(200)
          .style("opacity", 0.9);
        tooltip.html(`Day: ${d.day}<br/>Cups Sold: ${d.cups_sold}<br/>Average Price: ${d.avg_price.toFixed(2)}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        d3.select(this).style("fill", "transparent");
        tooltip.transition()
          .duration(500)
          .style("opacity", 0);
      }),
    update => update
      .on("mouseover", function(event, d) {
        d3.select(this).style("fill", "black").style("opacity", 0.3);
        tooltip.transition()
          .duration(200)
          .style("opacity", 0.9);
        tooltip.html(`Day: ${d.day}<br/>Cups Sold: ${d.cups_sold}<br/>Average Price: ${d.avg_price.toFixed(2)}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        d3.select(this).style("fill", "transparent");
        tooltip.transition()
          .duration(500)
          .style("opacity", 0);
      })
      .call(update => update.transition()
        .duration(ANIMATION_DURATION)
        .attr("cx", d => x(d.day))
        .attr("cy", d => y(d.cups_sold + d.avg_price / 2))),
    exit => exit.remove()
  );

  // Update axes
  let xAxis = svg.select(".x-axis");
  if (xAxis.empty()) {
    xAxis = svg.append("g")
      .attr("class", "x-axis")
      .attr("transform", `translate(0,${CHART_HEIGHT - MARGIN.bottom})`);
  }
  xAxis.transition().duration(ANIMATION_DURATION).call(d3.axisBottom(x));

  let yAxis = svg.select(".y-axis");
  if (yAxis.empty()) {
    yAxis = svg.append("g")
      .attr("class", "y-axis")
      .attr("transform", `translate(${MARGIN.left},0)`);
  }
  yAxis.transition().duration(ANIMATION_DURATION).call(d3.axisLeft(y));

  // Update labels
  let xLabel = svg.select(".x-label");
  if (xLabel.empty()) {
    xLabel = svg.append("text")
      .attr("class", "x-label")
      .attr("x", CHART_WIDTH / 2)
      .attr("y", CHART_HEIGHT - 5)
      .attr("text-anchor", "middle")
      .text("Day");
  }

  let yLabel = svg.select(".y-label");
  if (yLabel.empty()) {
    yLabel = svg.append("text")
      .attr("class", "y-label")
      .attr("transform", "rotate(-90)")
      .attr("x", -CHART_HEIGHT / 2)
      .attr("y", 15)
      .attr("text-anchor", "middle")
      .text("Cups Sold + Avg Price");
  }

}

// Scatterplot
function updateScatterPlot(data) {
  let svg = d3.select("#Scatterplot-div").select("svg");
  
  if (svg.empty()) {
    svg = d3.select("#Scatterplot-div")
      .append("svg")
      .attr("width", CHART_WIDTH)
      .attr("height", CHART_HEIGHT);
  }

  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.cups_sold))
    .nice()
    .range([MARGIN.left, CHART_WIDTH - MARGIN.right]);

  const y = d3.scaleLinear()
    .domain(d3.extent(data, d => d.avg_price))
    .nice()
    .range([CHART_HEIGHT - MARGIN.bottom, MARGIN.top]);

  const color = d3.scaleOrdinal()
    .domain(["Weekday", "Weekend", "Holiday"])
    .range(["SandyBrown", "RosyBrown", "Brown"]);

  // Update circles with transition
  const circles = svg.selectAll("circle")
    .data(data);

  circles.join(
    enter => enter.append("circle")
      .attr("cx", d => x(d.cups_sold))
      .attr("cy", d => y(d.avg_price))
      .attr("r", 0)
      .attr("fill", d => color(d.day_type))
      .attr("opacity", 0.8)
      .on("mouseover", function(event, d) {
        d3.select(this).attr("r", 8).style("stroke", "black").style("stroke-width", 2);
        tooltip.transition()
          .duration(50)
          .style("opacity", 0.9);
        tooltip.html(`Cups Sold: ${d.cups_sold}<br/>Average Price: $${d.avg_price.toFixed(2)}<br/>Day Type: ${d.day_type}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        d3.select(this).attr("r", 4).style("stroke", "none");
        tooltip.transition()
          .duration(300)
          .style("opacity", 0);
      })
      .call(enter => enter.transition()
        .duration(ANIMATION_DURATION)
        .attr("r", 4)),
    update => update
      .on("mouseover", function(event, d) {
        d3.select(this).attr("r", 8).style("stroke", "black").style("stroke-width", 2);
        tooltip.transition()
          .duration(50)
          .style("opacity", 0.9);
        tooltip.html(`Cups Sold: ${d.cups_sold}<br/>Average Price: $${d.avg_price.toFixed(2)}<br/>Day Type: ${d.day_type}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(d) {
        d3.select(this).attr("r", 4).style("stroke", "none");
        tooltip.transition()
          .duration(300)
          .style("opacity", 0);
      })
      .call(update => update.transition()
        .duration(ANIMATION_DURATION)
        .attr("cx", d => x(d.cups_sold))
        .attr("cy", d => y(d.avg_price))
        .attr("fill", d => color(d.day_type))),
    exit => exit.call(exit => exit.transition()
      .duration(ANIMATION_DURATION)
      .attr("r", 0)
      .remove())
  );

  // Update axes
  let xAxis = svg.select(".x-axis");
  if (xAxis.empty()) {
    xAxis = svg.append("g")
      .attr("class", "x-axis")
      .attr("transform", `translate(0,${CHART_HEIGHT - MARGIN.bottom})`);
  }
  xAxis.transition().duration(ANIMATION_DURATION).call(d3.axisBottom(x));

  let yAxis = svg.select(".y-axis");
  if (yAxis.empty()) {
    yAxis = svg.append("g")
      .attr("class", "y-axis")
      .attr("transform", `translate(${MARGIN.left},0)`);
  }
  yAxis.transition().duration(ANIMATION_DURATION).call(d3.axisLeft(y));

  // Update labels
  let xLabel = svg.select(".x-label");
  if (xLabel.empty()) {
    xLabel = svg.append("text")
      .attr("class", "x-label")
      .attr("x", CHART_WIDTH / 2)
      .attr("y", CHART_HEIGHT - 5)
      .attr("text-anchor", "middle")
      .text("Cups Sold");
  }

  let yLabel = svg.select(".y-label");
  if (yLabel.empty()) {
    yLabel = svg.append("text")
      .attr("class", "y-label")
      .attr("transform", "rotate(-90)")
      .attr("x", -CHART_HEIGHT / 2)
      .attr("y", 15)
      .attr("text-anchor", "middle")
      .text("Average Price");
  }

  // Add/update legend
  let legend = svg.select(".legend");
  if (legend.empty()) {
    legend = svg.append("g")
      .attr("class", "legend")
      .attr("transform", `translate(${CHART_WIDTH - MARGIN.right - 80}, ${MARGIN.top + 10})`);
  }

  const legendData = [
    { label: "Weekday", color: "SandyBrown" },
    { label: "Weekend", color: "RosyBrown" },
    { label: "Holiday", color: "Brown" }
  ];

  const legendItems = legend.selectAll(".legend-item")
    .data(legendData)
    .join(
      enter => {
        const group = enter.append("g")
          .attr("class", "legend-item")
          .attr("transform", (d, i) => `translate(0, ${i * 20})`)
          .style("opacity", 0);
        
        group.append("circle")
          .attr("cx", 6)
          .attr("cy", 6)
          .attr("r", 4)
          .attr("fill", d => d.color)
          .attr("opacity", 0.8);

        group.append("text")
          .attr("x", 15)
          .attr("y", 6)
          .attr("dy", "0.35em")
          .style("font-size", "12px")
          .text(d => d.label);

        return group.transition()
          .duration(ANIMATION_DURATION)
          .style("opacity", 1);
      },
      update => update,
      exit => exit.transition()
        .duration(ANIMATION_DURATION)
        .style("opacity", 0)
        .remove()
    );

}