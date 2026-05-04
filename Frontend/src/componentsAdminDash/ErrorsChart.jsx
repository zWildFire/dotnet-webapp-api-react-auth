import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Cell
} from 'recharts';
import PropTypes from 'prop-types';

const groupErrorStats = (stats) => {
  const grouped = {};

  stats.forEach(({ statusCode, count }) => {
    grouped[statusCode] = (grouped[statusCode] || 0) + count;
  });

  // Convert to array of { statusCode, count }
  return Object.entries(grouped).map(([statusCode, count]) => ({
    statusCode: Number(statusCode),
    count
  }));
};


const ErrorsChart = ({ errorStats }) => {
  const data = groupErrorStats(errorStats);

  const statusLabels = {
    200: 'OK',
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    500: 'Server Error',
  };

  const colors = {
    200: '#4caf50',
    400: '#ffb300',
    401: '#ff9800',
    403: '#f44336',
    404: '#fb8c00',
    500: '#e53935',
    default: '#2196f3'
  };

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h4>Error Frequency by Status Code</h4>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="statusCode"
            tickFormatter={(code) => `${code} ${statusLabels[code] || ''}`}
          />
          <YAxis allowDecimals={false} />
          <Tooltip
            formatter={(value, name) => [`${value} errors`, name]}
            labelFormatter={(code) => `${code} ${statusLabels[code] || ''}`}
          />
          <Legend />
          <Bar
            dataKey="count"
            fill="#8884d8"
            label={{ position: 'top' }}
            isAnimationActive={true}
          >
            {
              data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[entry.statusCode] || colors.default}
                />
              ))
            }
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
ErrorsChart.propTypes = {
  errorStats: PropTypes.arrayOf(
    PropTypes.shape({
      statusCode: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default ErrorsChart;
