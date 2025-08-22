function ExecuteScript(strId)
{
  switch (strId)
  {
      case "65XyXHiLPJJ":
        Script1();
        break;
      case "5eLqj4Np0rF":
        Script2();
        break;
      case "5ph83xPmWdx":
        Script3();
        break;
      case "61HQwDU5omU":
        Script4();
        break;
      case "6dYQ0AG1ObZ":
        Script5();
        break;
      case "5X8moqKNZ8u":
        Script6();
        break;
      case "5t1O8F6moin":
        Script7();
        break;
      case "5aTXyH7Jcbq":
        Script8();
        break;
      case "5aJRt75Ocua":
        Script9();
        break;
      case "5vJD25NjU5E":
        Script10();
        break;
      case "5UfrIu3HkR6":
        Script11();
        break;
      case "5mtBOr9ocHj":
        Script12();
        break;
      case "6ptJL57XETd":
        Script13();
        break;
      case "6fc3dAUplqV":
        Script14();
        break;
      case "5vdUCYXaGgt":
        Script15();
        break;
      case "6AnzuxaJf2A":
        Script16();
        break;
      case "6QZiRbmHfv6":
        Script17();
        break;
      case "61TIZBU8bxv":
        Script18();
        break;
      case "6Jf6chJxiX6":
        Script19();
        break;
      case "6imBbl4DhY1":
        Script20();
        break;
      case "5fPXKmzdRfh":
        Script21();
        break;
      case "6oY693O0jze":
        Script22();
        break;
      case "5m8UaP1FBSS":
        Script23();
        break;
      case "6XMdfKKfKnR":
        Script24();
        break;
      case "69y6Vo7wPgz":
        Script25();
        break;
      case "6GGXBTC9Y0U":
        Script26();
        break;
      case "5iI0iazVQ3g":
        Script27();
        break;
      case "5tmumflO67Q":
        Script28();
        break;
      case "6RBRo9xJzFY":
        Script29();
        break;
      case "6DkOOus22mX":
        Script30();
        break;
      case "6G8xnUm1Jcu":
        Script31();
        break;
      case "6610r9KxoF7":
        Script32();
        break;
      case "5iAPgVz8ZM6":
        Script33();
        break;
      case "6Q10X3NCUGq":
        Script34();
        break;
      case "5ifubhfuvFg":
        Script35();
        break;
      case "6FjyLDy6hD6":
        Script36();
        break;
      case "64SI5mT9LTK":
        Script37();
        break;
      case "6WN0VNWWdmX":
        Script38();
        break;
      case "6C6eZpXK7XD":
        Script39();
        break;
      case "5goQaDuVLcl":
        Script40();
        break;
      case "6Pq5Cmhjd2M":
        Script41();
        break;
      case "6f3Uj4i7zw7":
        Script42();
        break;
      case "6IS0OQHEEoU":
        Script43();
        break;
      case "6cKb1w1Ybh8":
        Script44();
        break;
      case "6TkjNAGkrTp":
        Script45();
        break;
      case "6HeBKYyxSCj":
        Script46();
        break;
      case "5itDD40S6w1":
        Script47();
        break;
      case "6LyHcX8a0eQ":
        Script48();
        break;
      case "5h7jtCdquX6":
        Script49();
        break;
      case "5zWkwxZLoJo":
        Script50();
        break;
      case "60hOpmTnUzO":
        Script51();
        break;
      case "6jLKmXAKgn4":
        Script52();
        break;
      case "6M5XpNxPqMW":
        Script53();
        break;
      case "640lvp1akzE":
        Script54();
        break;
      case "5eKdiqyyQ6b":
        Script55();
        break;
      case "6XeHdDB4gms":
        Script56();
        break;
      case "6VU32hiTloN":
        Script57();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6WleQQMFPhC');
const duration = 250;
const easing = 'linear';
const id = '5W1ZlChQTrY';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6WleQQMFPhC');
const duration = 250;
const easing = 'linear';
const id = '5W1ZlChQTrY_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  player.once(() => {
const target = object('5mAxb9x2qra');
const duration = 1000;
const easing = 'ease-out';
const id = '6S9Wwat3muC';
const pulseAmount = 0.07;
const delay = 35708;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  const target = object('5mAxb9x2qra');
const duration = 1000;
const easing = 'ease-out';
const id = '6S9Wwat3muC';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('5mAxb9x2qra');
const duration = 1000;
const easing = 'ease-out';
const id = '67NSjDJc4wp';
const teeterAmount = 4;
player.addForTriggers(
id,
target.animate(
[ {rotate: '0deg' }, 
{rotate: `-${teeterAmount}deg` }, 
{rotate: `${teeterAmount}deg` }, 
{rotate: `-${teeterAmount}deg` }, 
{rotate: '0deg' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
