export const ORTHOGONAL = 'orthogonal';
export const ORTHOGONAL_VALUE = 'Orthogonal';
export const NODE_LINK = 'node_link';
export const NODE_LINK_VALUE = 'Node Link';
export const SUNBURST = 'sunburst';
export const PARCOORDS = 'parcoords';
export const PARCOORDS_VALUE = 'Parallel Coordinates';
export const PARCATS = 'parcats';
export const PARCATS_VALUE = 'Parallel Categories';
export const SIMPLETIMELINE = 'simple_timeline';
export const HEATMAPSCATTERPLOT = 'heatmap_scatterplot';
export const SUNBURST_VALUE = 'Sunburst';
export const SCATTERPLOT = 'scatterplot';
export const SCATTERPLOT_VALUE = 'Scatterplot';
export const SCATTER = 'scatter';
export const BAR_CHART = 'bar_chart';
export const BAR_CHART_VALUE = 'Bar Chart';
export const ICICLE = 'icicle';
export const ICICLE_VALUE = 'Icicle Chart';
export const TREEMAP = 'treemap';
export const TREEMAP_VALUE = 'Tree Map';
export const HYPER_GRAPH = 'hyper_graph';
export const HYPER_GRAPH_VALUE = 'Hypergraph';
export const TIMELINE_VALUE = 'Timeline';
export const STORYLINE = 'Storyline';
export const STRAIGHTLINE = 'Straightline';
export const GRAPH_VISUALIZATION = 'graph_vis';
export const HIERARCHY_VISUALIZATION = 'hierarchy_vis';
export const PARALLEL_PLOT = 'parallel_plot';
export const BASELINE_VISUALIZATION = 'baseline_vis';
export const FACET_VISUALIZATION = 'facet_vis';
export const HISTORGRAM_VISUALIZATION = 'histogram_vis';
export const HEATMAP = 'Heatmap';
export const GRAPH_TYPE = 'graphType';
export const VIS_TYPE = 'visType';
export const X_AXIS = 'xAxis';
export const Y_AXIS = 'yAxis';
export const START_TIME = 'startTime';
export const END_TIME = 'endTime';
export const SCATTER_DOTS_COLOR = 'scatterDotsColor';
export const COMPARISON = 'comparison';
export const COMPARISON_VALUE = 'comparisonValue';
export const COMPARISON_FILTER = 'comparisonFilter';
export const NODE_COLOR = 'nodeColor';
export const NODE_SIZE = 'nodeSize';
export const NODE_LABEL = 'nodeLabel';
export const LINE_COLOR = 'lineColor';
export const LINE_WIDTH = 'lineWidth';
export const LINE_STYLE = 'lineStyle';
export const FACET = 'facet';
export const BINS = 'bins';
export const BARMODE = 'barMode';
export const ORDERING = 'ordering';
export const COLOR = 'color';
export const AGGREGATION = 'aggregation';
export const AGGREGATION_OPTION = 'aggregationOption';
export const DATE_GRANULARITY = 'dateGranularity';
export const DATES = 'dates';
export const TEMPORAL = 'temporal';
export const NUMERIC = 'numeric';
export const CATEGORICAL = 'categorical';
export const GRANULARITY = 'granularity';
export const LABEL = 'label';
export const VALUE = 'value';
export const COUNT = 'count';
export const AVERAGE = 'average';
export const SUM = 'sum';
export const AGG_BY = 'aggBy';
export const AGG_HOW = 'aggHow';
export const UNSET = 'unset';
export const UNDEFINED = 'undefined';
export const NONE = 'none';
export const NO_BINNING = 'no-binning';
export const PREVENT_TAB_CHANGE = 'prevent-tab-change';
export const MARKERS = 'markers';
export const MARKER = 'marker';
export const LINE = 'line';
export const LINES = 'lines';
export const LINES_MARKERS = 'lines+markers';
export const GROUP = 'group';
export const STACK = 'stack';
export const OVERLAY = 'overlay';
export const BASE_SIZE = 500;
export const BASE_WIDTH = 800;
export const BASE_DIMENSIONS = {width: BASE_WIDTH, height: BASE_SIZE};
export const PREVIEW_SIZE = {width: 400, height: 300};
export const TIME_RANGE = 'timeRange';
export const IMPORTED_TIME_RANGE = 'importedTimeRange';
export const MISSING_PROPERTY_STRING_DESCRIPTOR = 'Not Found';
export const DEFAULT_NODE_COLOR = 'rgba(0, 0, 0, .2)';
export const LIGHT_GREY = 'rgb(245,245,245)';
export const DARK_GREY = 'rgb(45,45,45)';
export const EQUALS = 'equals'; // Feels like the most redundant line of code I've ever written.
export const EXCLUDES = 'excludes';
export const LESS_THAN = '<';
export const GREATER_THAN = '>';
export const LESS_THAN_OR_EQUAL = '<=';
export const GREATER_THAN_OR_EQUAL = '>=';
export const BETWEEN = 'between';
export const EQUALS_SIGNS = '==';
export const DAY_OF_MONTH = 'dayOfMonth';
export const MONTH_OF_YEAR = 'monthOfYear';
export const YEAR = 'year';
export const HOUR_OF_DAY = 'hourOfDay';
export const DAY_OF_YEAR = 'dayOfYear';
export const WEEK_OF_YEAR = 'isoWeekOfYear';
export const ISO_WEEK_OF_YEAR = 'isoWeekOfYear';
export const ISO_DAY_OF_WEEK = 'isoDayOfWeek';
export const OPACITY = 'opacity';
export const FILL_OPACITY = 'fill-opacity';
export const FOREGROUND_SIZE = 'foregroundSize';
export const GRAYSCALE = 'grayscale';
export const DEFAULT_DATE_FORMAT = 'yyyy-MM-dd HH:mm:ss';

export const BAR_MODE_OPTIONS = [GROUP, STACK, OVERLAY];

export const GRAPH_TYPE_VALUES = [
    ORTHOGONAL_VALUE,
    NODE_LINK_VALUE,
    SUNBURST_VALUE,
    PARCATS_VALUE,
    PARCOORDS_VALUE,
    ICICLE_VALUE,
    SCATTERPLOT_VALUE,
    BAR_CHART_VALUE,
    TREEMAP_VALUE,
    HYPER_GRAPH_VALUE,
    TIMELINE_VALUE,
    STRAIGHTLINE,
    STORYLINE,
    HEATMAP,
];

const GRAPH_VIS_BASE_DESCRIPTION =
    'Shows entities in the data as nodes and their direct relationships with other entities as lines between the nodes. Temporal data associated with the nodes determine their their x-coordinate, which aligns nodes by time attributes.';

const IMAGES_LOCATION = '/assets/images/';

export const GRAPH_VIS_TYPES = [
    {
        id: NODE_LINK,
        value: NODE_LINK_VALUE,
        description: `${GRAPH_VIS_BASE_DESCRIPTION} Plots all entities as nodes.`,
        image: `${IMAGES_LOCATION}nodelink.png`,
    },
    {
        id: ORTHOGONAL,
        value: ORTHOGONAL_VALUE,
        description: `${GRAPH_VIS_BASE_DESCRIPTION} Plots entities as bars whose width reflects the timeframe associated with that entity.`,
        image: `${IMAGES_LOCATION}orthogonal.png`,
    },
];

export const HIERARCHICAL_VIS_TYPES = [
    {
        id: SUNBURST,
        value: SUNBURST_VALUE,
        description:
            'Shows relationships between features in the data using nested circles. Proportions of the data attributed to categories or grouped values in the data is represented as sectors in one level in the nested circles.',
        image: `${IMAGES_LOCATION}sunburst.png`,
    },
    {
        id: ICICLE,
        value: ICICLE_VALUE,
        description:
            'Shows hierarchical data where each component of the hierarchy is represented as a rectangle. The breakdown of that component of the hierarchy is represented using smaller rectangles to the right of it. The amount of data each rectangle represents is represented as the height of the rectangle.',
        image: `${IMAGES_LOCATION}icicle.png`,
    },
    {
        id: TREEMAP,
        value: TREEMAP_VALUE,
        description:
            'Shows hierarchical data using nested rectangles, with division of data within each part of the hierarchy represented as a set of smaller rectangles within the larger rectangle. The amount of data the rectangle is represented as the size of the rectangle.',
        image: `${IMAGES_LOCATION}treemap.png`,
    },
];

export const PARALLEL_TYPES = [
    {
        id: PARCATS,
        value: PARCATS_VALUE,
        description: `Each variable in the data set is represented by a column of rectangles, where each rectangle corresponds to a discrete value for that variable. Combinations of categories within the dataset are connected by lines, where line thickness represents the relative frequency of occurrence of that combination of categories in the dataset.`,
        image: `${IMAGES_LOCATION}parallelCategories.png`,
    },
    {
        id: PARCOORDS,
        value: PARCOORDS_VALUE,
        description: `Each variable in the dataset is represented as a vertical axis, and all the axes are placed parallel to each other. Lines representing individual data points pass through the value that the given data point has on each axis.`,
        image: `${IMAGES_LOCATION}parallelCoordinates.png`,
    },
];

export const BASELINE_TYPES = [
    {
        id: SIMPLETIMELINE,
        value: TIMELINE_VALUE,
        description:
            'A horizontal timeline showing the specified data over time. Each rectangle is a relevant chunk of time. Rectangles can be colored by specific associated information.',
        image: `${IMAGES_LOCATION}baseline.png`,
    },
];

export const HYPERGRAPH_TYPES = [
    {
        id: STORYLINE,
        value: STORYLINE,
        description:
            'Shows the change in temporal features of entities over time as a storyline. Since each line represents one or more entities and the x-axis represents time, the nodes that the line moves through represent different data that the entities have at that moment in time.',
        image: `${IMAGES_LOCATION}storyline.png`,
    },
    {
        id: STRAIGHTLINE,
        value: STRAIGHTLINE,
        description:
            'Shows the change in temporal features of entities over time as straight lines, in which entities are assigned a unique vertical position. Since each line represents one or more entities and the x-axis represents time, the nodes that the line moves through represent different data that the entities have at that moment in time.',
        image: `${IMAGES_LOCATION}straightline.png`,
    },
];

export const FACET_TYPES = [
    {
        id: HEATMAPSCATTERPLOT,
        value: HEATMAP,
        description:
            'Shows data points plotted on x-y axes against a background that uses color to show another value, often probability or frequency. Time is represented on the x-axis.',
        image: `${IMAGES_LOCATION}facetBW.png`,
    },
];
export const SCATTERPLOT_TYPES = [
    {
        id: SCATTERPLOT,
        value: SCATTERPLOT_VALUE,
        description:
            'Shows the relationship between two numerical/temporal variables. Each point represents a data point, and the x and y coordinates of the point represent the values of the two variables for that data point.',
        image: `${IMAGES_LOCATION}scatterplot.png`,
    },
];

export const BAR_CHART_TYPES = [
    {
        id: BAR_CHART,
        value: BAR_CHART_VALUE,
        description:
            'Shows the distribution of a variable over each of its unique categories. Each bar represents a category, and the height of the bar represents the number of data points in the dataset that belong to that category or the aggregation of the y-axis for that category.',
        image: `${IMAGES_LOCATION}barchart.png`,
    },
];

export const VIS_OPTIONS = {
    [GRAPH_VISUALIZATION]: {
        title: 'Graph Visualization',
        description: 'This graph illustrates who did what when.',
        options: GRAPH_VIS_TYPES,
    },
    [HIERARCHY_VISUALIZATION]: {
        title: 'Hierarchy Visualization',
        description:
            'This graph shows a summary of the distribution of some returned data.',
        options: HIERARCHICAL_VIS_TYPES,
    },
    [PARALLEL_PLOT]: {
        title: 'Parallel Plot',
        description:
            'A set of vertical axes, all placed parallel to each other. Each axis is a column or category of interest. Lines representing individual datapoints pass through the value that the given datapoint has on each axis. Segments of each axis can be highlighted and the axes can be rearranged.',
        options: PARALLEL_TYPES,
    },
    [HYPER_GRAPH]: {
        title: HYPER_GRAPH_VALUE,
        options: HYPERGRAPH_TYPES,
    },
    [BASELINE_VISUALIZATION]: {
        title: 'Baseline',
        options: BASELINE_TYPES,
    },
    [FACET_VISUALIZATION]: {
        title: 'Facet',
        options: FACET_TYPES,
    },
    [SCATTERPLOT]: {
        title: SCATTERPLOT_VALUE,
        options: SCATTERPLOT_TYPES,
    },
    [BAR_CHART]: {
        title: BAR_CHART_VALUE,
        options: BAR_CHART_TYPES,
    },
};
