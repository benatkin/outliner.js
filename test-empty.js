// Run with jsdom and traverse installed.
var assert = require('assert');
var fs = require('fs');
var window = new (require('jsdom').JSDOM)('', { runScripts: 'outside-only' }).window;
window.require = require;
['public/vendor/jquery-1.7.1.js', 'public/vendor/underscore-1.2.4.js',
 'public/vendor/backbone-0.5.3.js', 'lib/outliner.js'].forEach(function(file) {
  window.eval(fs.readFileSync(__dirname + '/' + file, 'utf8'));
});

var $ = window.jQuery;
var builder = new window.Outliner.CollectionBuilder();
function label(value) {
  var el = $('<div>');
  builder.render(el, 'key', value);
  return el.find('.collectionValue').text();
}
var leaf = new window.Outliner.LeafBuilder();
assert.strictEqual(label([]), '<empty array>');
assert.strictEqual(label({}), '<empty object>');
assert.strictEqual($(leaf.renderValue('key', '').span).text(), '<empty string>');
assert.strictEqual($(leaf.renderValue('key', 'abc').span).text(), 'abc');
window.close();
