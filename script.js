let i=0, imgArr=new Array();
imgArr[0]="https://yuo-o.github.io/rainfish/GI.png";
imgArr[1]="https://yuo-o.github.io/rainfish/GI2.png";
imgArr[2]="https://yuo-o.github.io/rainfish/GI3.png";

function showImg() {
document.getElementById('ico').src=imgArr[i];
i=(i+1)%3;
}

function show() {
 setInterval(showImg,2000);
}