const fg = require("fast-glob");
const fs = require("fs");

module.exports = async function (paths) {
  const files = await fg(paths);
  const classes = new Set();

  files.forEach(file => {
    const content = fs.readFileSync(file, "utf8");
    const matches = content.match(/class="([^"]+)"/g) || [];

    matches.forEach(m => {
      m.replace(/class=|"/g, "")
        .split(/\s+/)
        .forEach(c => classes.add(c));
    });
  });

  return [...classes];
};
