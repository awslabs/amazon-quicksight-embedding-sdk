import type {Datapoint} from '../../../src';

it('exposes dimension and measure columns on callback datapoints', () => {
    const columns: Datapoint['Columns'] = [
        {Dimension: {String: {Column: {DataSetIdentifier: 'orders', ColumnName: 'region'}}}},
        {
            Measure: {
                Decimal: {
                    Column: {DataSetIdentifier: 'orders', ColumnName: 'sales'},
                    AggregationFunction: {SimpleNumericalAggregation: 'SUM'},
                },
            },
        },
    ];

    expect(columns[0].Dimension?.String?.Column.ColumnName).toBe('region');
    expect(columns[1].Measure?.Decimal?.AggregationFunction?.SimpleNumericalAggregation).toBe('SUM');
});
