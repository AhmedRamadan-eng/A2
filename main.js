//Q1

// const path = require('path');

// function logFileAndDir(){
//     const filePath=(__dirname);
//     const  dirPath =(__filename);


//  console.log("File:", filePath);
// console.log("Dir:", dirPath);

// }
// logFileAndDir()
////////////////////////////////////////////////////////////////////////////////
// //Q2
//  const path = require('path');

//   const mypath ="D:/c45/week2/Assignment2/main.js"
//  function logfilename(){

//    const basnam = path.basename(mypath);

// console.log(basnam);

//  }
//  logfilename()
/////////////////////////////////////////////////////////////////////////////////////////////
////Q3

// const path = require('path');
//  const formatedpath = {
//      root: 'D:/',
//      dir: 'D:/c45/week2/Assignment2', base: 'main.js',
//       ext: '.js',
//        name: 'main' } 
//       function formatpath ()
//       { const formatmypath = path.format(formatedpath);

//         console.log(formatmypath); }
//        formatpath ()


////or
// const path = require('path');

// function formatPath(obj)
//  {
//   const formatdPath = path.format(obj);
//   console.log(formatdPath);
// }

// const myPathObj = {
//   dir: 'D:/c45/week2/Assignment2',
//   name: 'main',
//   ext: '.js'
// };

// formatPath(myPathObj);


///////////////////////////////////////////////////////////////////////////////
///Q4
// const path = require('path');
//  const mypath ="D:/c45/week2/Assignment2/main.js"
// function extpath (){

//      const extnam = path.extname(mypath);
//      console.log(extnam);
     
// }
// extpath ()
//////////////////////////////////////////////////////////////////////
////Q5
//  const path = require('path');
 
//   function  parsePath(obj){
//     const parsed = path.parse(obj);
//      return { Name: parsed.name, Ext: parsed.ext };
//   }
//     const mypath ="D:/c45/week2/Assignment2/main.js"
// console.log(parsePath(mypath));
///////////////////////////////////////////////////////////////
///Q6
// const path = require('path');

//     const mypath ="D:/c45/week2/Assignment2/main.js"
//     function checkisabsolute()
//     {

// const  check= path.isAbsolute(mypath);
// console.log(check);

//     }
//     checkisabsolute()
 ///////////////////////////////////////////////////////////
///Q7
//    function jons(...segments){
// return segments.join("/");
//  }
// console.log(jons("src", "components", "App.js"));
////////////////////////////////////////////////////////////////////
// ////Q8
// const path = require("path");
// const mypath = "./main.js";

// function relativemypath() {
//     const relativepath = path.resolve(mypath);
//     console.log(relativepath);
// }

// relativemypath();


/////////////////////////////////////////////////////////////////////
///Q9

// const path = require('path');

// function joinPaths(path1, path2) {
//   return path.join(path1, path2);
// }

// console.log(joinPaths('/folder1', 'folder2/file.txt'));
/////////////////////////////////////////////////////////////////////////////////////////////
//Q10
// const fs = require("fs");

// const path = require("path")

// function deletfile(filePath){
//     const filename=path.basename(filePath);
//    fs.unlink(filePath, (err) => {
//     if (err) {
//       console.log("err");
//     } else {
//       console.log('ok');
//     }
//   });
// }

//  deletfile('data.json');
 /////////////////////////////////////////////////////////
 /////Q11
//  const fs = require("fs");

// function createFolderSync(folderName) {
//   try {
//     fs.mkdirSync(folderName);  
//     console.log("Success");
//   } catch (err)
//    {

//     console.error("no" ,err);
//   }
// }


// createFolderSync("myFolder");
///////////////////////////////////////////
////Q12
// const {EventEmitter} = require('events');

// const events=new EventEmitter();

// events.on("start",(masg)=>{
//   console.log(masg)
  
// })

// events.emit("start",'Welcome event triggered!')
////////////////////////////////////////////////////////////////////////
///Q13
// const {EventEmitter} = require('events');

// const events=new EventEmitter();

// events.on("login",(username)=>{
//   console.log(`User logged in: ${username}`);
  
  
// });

// events.emit("login",'Ahmed')
///////////////////////////////////////////////////////////
/////Q14
// const fs = require('fs');

// const content = fs.readFileSync('./notes.txt', 'utf8');

// console.log(content);
////////////////////////////////////////////////////////////////////////////
////Q15

//  const fs = require('fs');

// const path = './async.txt';
// const content = 'Async save';


// fs.writeFile(path, content, 'utf8', (err) => {
//   if (err) {
//     console.error('Error writing file:', err);
//   } else {
//     console.log('File saved successfully!');
//   }
// });
//////////////////////////////////////////
///q16
//  const fs = require('fs');

// function checkExists(path){
//     return fs.existsSync(path)
// }
// console.log(checkExists("./notes.txt"));
////////////////////////////////////////////////
// const os = require("os");

// function getSystemInfo() {
//     return {
//         platform: os.platform(),   
//         architecture: os.arch()   
//     };
// }

// console.log(getSystemInfo());
/////////////////////////////////////////////////////////////
           //////. Bonus  /////
///Q1
// function checkgapnum(arr,k){
//     let n = arr.length;
// for(let i=0 ; i<n ;i++ ){
//     let gapunm = arr[i] - (i + 1);
//     if(gapunm>=k){
//         return k+i
//     }

   
// }

//     // // لو هش جوا  يبقى خارجها
// return k+n
  
// }
// const arr = [2, 3, 4, 7, 11];//1 5 6 8 9 10 11 12 13 14 15
//  const k = 5;//9
// //  const k =10;
// console.log(checkgapnum(arr, k)); 
