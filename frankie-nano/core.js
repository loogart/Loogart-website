export const digits=n=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];
export function lesson(a,b,op){
 const states=[];let blocks=digits(a);const push=(text,extra={})=>states.push({text,blocks:[...blocks],...extra});
 push(`Représente ${a} avec les blocs.`);
 if(op==='+'){
 const d=digits(b);blocks=blocks.map((v,i)=>v+d[i]);push(`Ajoute les blocs de ${b}. Réunis les unités, les dizaines et les centaines.`);
 for(let i=2;i>0;i--)if(blocks[i]>=10){blocks[i]-=10;blocks[i-1]++;push(i===2?'Échange 10 unités contre 1 dizaine.':'Échange 10 dizaines contre 1 centaine.',{column:i});}
 push(`${a} + ${b} = ${a+b}. Lis les centaines, les dizaines et les unités.`,{result:a+b});
 }else if(op==='−'){
 const d=digits(b);
 for(let i=2;i>=0;i--){
 if(blocks[i]<d[i]){let j=i-1;while(j>=0&&!blocks[j])j--;for(;j<i;j++){blocks[j]--;blocks[j+1]+=10;push(j===0?'Échange 1 centaine contre 10 dizaines.':'Échange 1 dizaine contre 10 unités.',{column:j+1});}}
 blocks[i]-=d[i];push(`Enlève ${d[i]} ${['centaine(s)','dizaine(s)','unité(s)'][i]}.`,{column:i});
 }
 push(`${a} − ${b} = ${a-b}. Compte les blocs qui restent.`,{result:a-b});
 }else{
 const total=op==='×'?a*b:a;const groups=op==='×'?a:b;const per=total/groups;
 states.length=0;states.push({text:op==='×'?`Prépare ${groups} groupes de ${b} jetons.`:`Partage ${a} jetons entre ${b} groupes.`,blocks:[0,0,0],groups:0,per,total});
 for(let g=1;g<=groups;g++)states.push({text:op==='×'?`Groupe ${g} : ${g} × ${b} = ${g*b} jetons.`:`Mets ${per} jetons dans le groupe ${g}. Chaque groupe doit recevoir la même quantité.`,blocks:[0,0,0],groups:g,per,total});
 states.push({text:op==='×'?`${a} × ${b} = ${total}. Il y a ${total} jetons en tout.`:`${a} ÷ ${b} = ${per}. Il y a ${per} jetons par groupe.`,blocks:[0,0,0],groups,per,total,result:op==='×'?total:per});
 }return states;
}
export function exercise(op,level=2,rng=Math.random){const rand=(a,b)=>a+Math.floor(rng()*(b-a+1));let a,b;
 if(op==='×'){a=rand(2,5);b=rand(1,10);}else if(op==='÷'){b=rand(2,5);a=b*rand(1,10);}else{const max=level===1?99:999;a=rand(10,op==='+'?max-1:max);b=rand(1,op==='+'?max-a:a);if(op==='−'&&b>a)[a,b]=[b,a];}
 return {a,b,op,answer:op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b};}
export const scenes=[
 {theme:'Au parc',kind:'ball',subject:'Le garçon',verb:'joue',end:'au ballon',words:['Le','garçon','joue','au','ballon','.']},
 {theme:'Dans le jardin',kind:'cat',subject:'Le chat',verb:'regarde',end:'un papillon',words:['Le','chat','regarde','un','papillon','.']},
 {theme:'À la maison',kind:'book',subject:'La fille',verb:'lit',end:'un livre',words:['La','fille','lit','un','livre','.']},
 {theme:'À la plage',kind:'sand',subject:'Le garçon',verb:'construit',end:'un château',words:['Le','garçon','construit','un','château','.']},
 {theme:'À la cuisine',kind:'apple',subject:'La fille',verb:'mange',end:'une pomme',words:['La','fille','mange','une','pomme','.']},
 {theme:'En hiver',kind:'snow',subject:'Les enfants',verb:'font',end:'un bonhomme de neige',words:['Les','enfants','font','un','bonhomme','de','neige','.']},
 {theme:'Dans le ciel',kind:'bird',subject:'Un oiseau',verb:'vole',end:'dans le ciel',words:['Un','oiseau','vole','dans','le','ciel','.']},
 {theme:'À vélo',kind:'bike',subject:'La fille',verb:'roule',end:'à vélo',words:['La','fille','roule','à','vélo','.']},
 {theme:'Sous la pluie',kind:'rain',subject:'Le garçon',verb:'porte',end:'un parapluie',words:['Le','garçon','porte','un','parapluie','.']},
 {theme:'Au jardin',kind:'flower',subject:'La fille',verb:'arrose',end:'les fleurs',words:['La','fille','arrose','les','fleurs','.']},
 {theme:'À la fête',kind:'cake',subject:'Le garçon',verb:'souffle',end:'les bougies',words:['Le','garçon','souffle','les','bougies','.']},
 {theme:'À l’école',kind:'school',subject:'Les enfants',verb:'vont',end:'à l’école',words:['Les','enfants','vont','à','l’école','.']}
];
export const sentence=s=>s.words.join(' ').replace(/\s+([.!?])/g,'$1');
export const normalize=s=>s.normalize('NFC').replace(/[’']/g,"'").replace(/\s+/g,' ').replace(/\s+([.!?])/g,'$1').trim();
export function shuffle(a){return [...a].sort(()=>Math.random()-.5);}
