let curLang='urdu';
function setLang(l){curLang=l;document.getElementById('btnUrdu').classList.toggle('active',l==='urdu');document.getElementById('btnEng').classList.toggle('active',l==='eng')}
document.getElementById('code').addEventListener('input',e=>{document.getElementById('lineCount').innerText=e.target.value.split('\n').length+' lines'});
document.getElementById('lineCount').innerText=document.getElementById('code').value.split('\n').length+' lines';

function loadSample(){document.getElementById('code').value=`for(let i=1; i<=10; i++){\n  if(i % 2 == 0){\n    console.log(i + " is Even");\n  }\n}`;explainCode()}

function explainCode(){
  let code=document.getElementById('code').value;
  let lang=document.getElementById('lang').value;
  if(!code.trim()){alert("Pehle code paste karo!");return}
  let lines=code.split('\n').length;
  let hasFunc=code.includes('function')||code.includes('def ');
  let hasLoop=code.includes('for')||code.includes('while');
  let hasIf=code.includes('if');
  let hasReturn=code.includes('return');
  let hasVar=code.includes('let')||code.includes('const')||code.includes('=');
  let out=document.getElementById('output');
  let tags=`<span class="tag">${lang}</span> <span class="tag">${lines} Lines</span> ${hasFunc?'<span class="tag">Function</span>':''} ${hasLoop?'<span class="tag">Loop</span>':''} ${hasIf?'<span class="tag">Condition</span>':''}`;
  if(curLang==='urdu'){
    out.innerHTML=`${tags}
    <p class="line" style="margin-top:14px"><b>📌 Asaan Lafzon Me:</b><br>Ye code total <b>${lines} lines</b> ka hai aur iska kaam data ko process karke result nikalna hai.</p>
    <p class="line"><b>🔍 Step by Step:</b><br>1. Pehle ${hasVar?'variables me values save hoti hain.':'code start hota hai.'}<br>2. ${hasIf?'Phir <b>if condition</b> check hoti hai, agar shart sahi hai to alag kaam hota hai.':'Phir code aage chalta hai.'}<br>3. ${hasLoop?'Phir <b>loop</b> chalta hai, jo ek hi kaam baar baar karta hai.':'Phir aage ki lines chalti hain.'}<br>4. ${hasReturn?'Aakhir me <b>return</b> se final answer wapis milta hai.':'Aakhir me result mil jata hai.'}</p>
    <p class="line"><b>💡 Seekhne Wali Baat:</b><br>Is code me tumne <b>${hasLoop?'Loop':'Function'} + ${hasIf?'Condition':'Variables'}</b> ka use seekh liya. Yehi cheez real software house me roz use hoti hai!</p>`;
  } else {
    out.innerHTML=`${tags}
    <p class="line" style="margin-top:14px"><b>📌 In Simple Words:</b><br>This code has <b>${lines} lines</b> and its job is to process data and return a result.</p>
    <p class="line"><b>🔍 Step by Step:</b><br>1. First, values are stored in variables.<br>2. ${hasIf?'Then an <b>if condition</b> is checked.':'Then code moves forward.'}<br>3. ${hasLoop?'Then a <b>loop</b> runs, repeating same task.':'Then next lines execute.'}<br>4. ${hasReturn?'Finally, <b>return</b> gives back final answer.':'Finally, you get result.'}</p>`;
  }
}
explainCode();