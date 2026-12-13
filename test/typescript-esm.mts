import { compileJSFileAsBinary } from 'boxednode';

void compileJSFileAsBinary({
  nodeVersionRange: '20',
  sourceFile: './source.js',
  targetFile: './target'
});
