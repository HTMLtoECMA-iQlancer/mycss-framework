#!usrbinenv node

const fs = require(fs);
const path = require(path);
const parse = require(..srcparser);
const generate = require(..srcgenerator);
const defaults = require(..srcdefaults);

const configPath = path.join(process.cwd(), mycss.config.js);

if (!fs.existsSync(configPath)) {
  console.error(❌ mycss.config.js not found);
  process.exit(1);
}

const userConfig = require(configPath);

(async () = {
  const classes = await parse(userConfig.content);
  const theme = { ...defaults, ...userConfig.theme };
  const css = generate(classes, theme);

  fs.writeFileSync(mycss.css, css);
  console.log(✅ mycss.css generated successfully);
})();
