module.exports = function (classes, theme) {
  let css = "";

  classes.forEach(cls => {
    // Padding
    if (cls.startsWith("p-")) {
      const k = cls.slice(2);
      if (theme.spacing[k])
        css += `.${cls}{padding:${theme.spacing[k]}}\n`;
    }

    // Margin
    if (cls.startsWith("m-")) {
      const k = cls.slice(2);
      if (theme.spacing[k])
        css += `.${cls}{margin:${theme.spacing[k]}}\n`;
    }

    // Text size
    if (cls.startsWith("text-")) {
      const k = cls.slice(5);
      if (theme.fontSize[k])
        css += `.${cls}{font-size:${theme.fontSize[k]}}\n`;
      if (theme.colors[k])
        css += `.${cls}{color:${theme.colors[k]}}\n`;
    }

    // Background
    if (cls.startsWith("bg-")) {
      const k = cls.slice(3);
      if (theme.colors[k])
        css += `.${cls}{background:${theme.colors[k]}}\n`;
    }
  });

  return css;
};
