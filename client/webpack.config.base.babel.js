import {resolve} from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import {CleanWebpackPlugin} from 'clean-webpack-plugin';

const SOURCE_FOLDER = resolve(__dirname, 'src');
const DIST_FOLDER = resolve(__dirname, 'dist');

export default {
  entry: resolve(SOURCE_FOLDER, 'index.jsx'),
  output: {
    path: DIST_FOLDER
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        loader: 'babel-loader',
        exclude: resolve(__dirname, 'node_modules')
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.s[ac]ss$/,
        use: ['style-loader', 'css-loader', 'sass-loader']
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
    alias: {
      '@components': resolve(SOURCE_FOLDER, 'components')
    }
  },
  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: resolve(SOURCE_FOLDER, 'index.html')
    })
  ]
}