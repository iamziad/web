function checkSpam(str) {
  const lc = str.toLowerCase();
  const has = lc.includes.bind(lc);
  return has("viagra") || has("xxx");
}

console.log(checkSpam('buy ViAgRA now') == true)
console.log(checkSpam('free xxxxx') == true)
console.log(checkSpam("innocent rabbit") == false)
