const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const fields = {};
const document = {
  createElement: () => ({style: {}}),
  getElementById(id) {
    const defaults = {window:40, amount:100, cut:75, ticket:'invoice missing'};
    return fields[id] ??= {value: defaults[id] ?? '', append(){}, replaceChildren(){}};
  }
};
const script = fs.readFileSync('index.html', 'utf8').split('<script>')[1].split('</script>')[0];
const context = vm.createContext({document, URLSearchParams, URL});
vm.runInContext(script, context);
const classify = text => context.predict(text);
assert.equal(classify('invoice missing').label,'Billing');
assert.equal(classify('unknownword').accept,false);
assert.equal(classify('invoice invoice').accept,false);
fields.cut.value = 100;
assert.equal(classify('invoice missing').accept,false);
