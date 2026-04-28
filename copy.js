const fse = require('fs-extra');
const path = require('path')

const srcDir = [path.join(__dirname, 'node_modules/three/build'), path.join(__dirname, 'node_modules/three/examples/jsm')]
const destDir = [path.join(__dirname, 'public/build'), path.join(__dirname, 'public/jsm')];

srcDir.forEach((dir, i) => {
  // To copy a folder or file
  fse.copySync(dir, destDir[i], { overwrite: true }, function (err) {
    if (err) {
      console.error(err);
    } else {
      console.log("success!");
    }
  });
})
