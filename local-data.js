/* Personal material is stored locally; there are no uploads or external requests. */
(function(){
  const key='ey-studybook-personal-content-v1';
  const base=window.PUBLIC_STUDY_DATA;
  const str=x=>typeof x==='string';
  const arr=(x,p)=>Array.isArray(x)&&x.every(p);
  const pair=x=>Array.isArray(x)&&x.length===2&&x.every(str);
  const check=data=>{
    if(!data||data.version!==1||!Array.isArray(data.study)||data.study.length!==base.study.length)throw Error('Not a compatible study content file.');
    if(!data.study.every((ch,i)=>ch&&ch.id===base.study[i].id&&ch.pack===base.study[i].pack&&
      ['title','short','intro','insight','takeaway'].every(k=>str(ch[k]))&&
      str(ch.time)&&/^\d+\s+min$/.test(ch.time)&&arr(ch.sections,pair)&&ch.sections.length===base.study[i].sections.length&&
      arr(ch.cards,pair)&&ch.cards.length===base.study[i].cards.length&&
      (ch.practice===undefined||arr(ch.practice,str))&&(ch.sources===undefined||arr(ch.sources,k=>str(k)&&Object.hasOwn(base.sources,k)))&&
      (ch.stats===undefined||typeof ch.stats==='boolean')))throw Error('Study content is incomplete or incompatible.');
    if(!arr(data.coverage,x=>Array.isArray(x)&&x.length===3&&x.every(str)&&base.study.some(c=>c.id===x[1])))throw Error('Checklist is invalid.');
    if(!arr(data.questions,x=>Array.isArray(x)&&x.length===4&&str(x[0])&&arr(x[1],str)&&x[1].length>=2&&Number.isInteger(x[2])&&x[2]>=0&&x[2]<x[1].length&&str(x[3]))||data.questions.length!==base.questions.length)throw Error('Knowledge check is invalid.');
    return {version:1,study:data.study,coverage:data.coverage,questions:data.questions};
  };
  let personal=null;
  try{const raw=localStorage.getItem(key);if(raw)personal=check(JSON.parse(raw));}catch(error){console.warn('Private content not loaded:',error.message);}
  window.study=personal?.study||base.study;
  window.packs=base.packs;
  window.sources=base.sources;
  window.coverage=personal?.coverage||base.coverage;
  window.quizQuestions=personal?.questions||base.questions;
  window.hasPrivateStudyContent=!!personal;
  window.importPrivateStudyContent=async file=>{
    if(!file||file.size>5000000)throw Error('Select the provided JSON file (maximum 5 MB).');
    const clean=check(JSON.parse(await file.text()));
    localStorage.setItem(key,JSON.stringify(clean));
  };
  window.removePrivateStudyContent=()=>localStorage.removeItem(key);
})();
