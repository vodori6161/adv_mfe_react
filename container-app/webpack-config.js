const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    publicPath: '/',
  },
  module: {
    rules: [
      {
        test: /\.js$/,           // For .js files
        exclude: /node_modules/, // Skip node_modules
        use: {
          loader: 'babel-loader' // Use Babel to transpile JSX
        }
      },
      {
        test: /\.css$/,          // For CSS files
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html'
    })
  ],
  devServer: {
    port: 3000,
    historyApiFallback: true
  }
};