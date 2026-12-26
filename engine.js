/* Fictional professional development workspace; no ranking, eligibility, or performance scores. */
(function(root){'use strict';
const people=[
{id:'DEV-01',name:'Alex Morgan',team:'Enterprise support',role:'Support specialist',path:'Technical specialist',interest:'Build deeper troubleshooting and knowledge-sharing experience.',skills:['Technical problem solving','Knowledge sharing','Communication'],checkin:'Week 2'},
{id:'DEV-02',name:'Sam Rivera',team:'Enterprise support',role:'Support specialist',path:'People leadership',interest:'Explore facilitation and coaching through voluntary shadowing.',skills:['Coaching & facilitation','Communication','Planning'],checkin:'Week 1'},
{id:'DEV-03',name:'Jordan Lee',team:'Technical services',role:'Technical support specialist',path:'Technical specialist',interest:'Practise integration diagnostics and documenting runbooks.',skills:['Technical problem solving','Knowledge sharing'],checkin:'Week 3'},
{id:'DEV-04',name:'Casey Brooks',team:'Technical services',role:'Technical support specialist',path:'Operations improvement',interest:'Explore process analysis and small controlled experiments.',skills:['Process improvement','Planning','Knowledge sharing'],checkin:'Week 2'},
{id:'DEV-05',name:'Taylor Quinn',team:'Customer operations',role:'Operations specialist',path:'People leadership',interest:'Observe a team discussion and practise inclusive meeting facilitation.',skills:['Coaching & facilitation','Planning','Communication'],checkin:'Week 4'},
{id:'DEV-06',name:'Riley Chen',team:'Customer operations',role:'Operations specialist',path:'Operations improvement',interest:'Develop confidence in evidence-based reporting and change planning.',skills:['Process improvement','Planning','Communication'],checkin:'Week 3'}
];
const categories=['Knowledge sharing','Mentoring & collaboration','Customer support','Process improvement','Learning & practice'];
const skills=['Technical problem solving','Knowledge sharing','Communication','Coaching & facilitation','Planning','Process improvement'];
const entries=[
['EV-01','DEV-01','Week 1','Knowledge sharing','Drafted troubleshooting guidance for a fictional recurring integration problem.','Learner reflection','Discuss how the guidance could be checked for accuracy and clarity.','Context agreed'],
['EV-02','DEV-01','Week 1','Customer support','Paired with a colleague to investigate an unusual fictional API issue.','Peer observation','Ask what was learned from the troubleshooting process.','Context agreed'],
['EV-03','DEV-01','Week 2','Learning & practice','Requested time to practise documenting a complex technical issue.','Learner reflection','Agree a manageable practice opportunity.','Context needed'],
['EV-04','DEV-02','Week 1','Mentoring & collaboration','Volunteered to facilitate a mock team retrospective.','Learner reflection','Ask which facilitation techniques felt helpful.','Context agreed'],
['EV-05','DEV-02','Week 1','Knowledge sharing','Shared a draft onboarding walkthrough with peers for discussion.','Peer observation','Invite the learner to reflect on questions raised by participants.','Context agreed'],
['EV-06','DEV-02','Week 2','Learning & practice','Expressed interest in shadowing a coaching conversation.','Learner reflection','Discuss consent, confidentiality and the learner’s preferred next step.','Context needed'],
['EV-07','DEV-03','Week 1','Customer support','Identified documentation that could be useful for a fictional integration investigation.','Learner reflection','Discuss source validation and when to ask for specialist help.','Context agreed'],
['EV-08','DEV-03','Week 2','Knowledge sharing','Prepared a draft runbook for a mock technical scenario.','Peer observation','Review how to test the runbook against an example.','Context needed'],
['EV-09','DEV-03','Week 2','Learning & practice','Practised reproducing a fictional issue in a sandbox.','Learner reflection','Ask which debugging steps the learner would repeat.','Context agreed'],
['EV-10','DEV-04','Week 1','Process improvement','Mapped information handoffs in a fictional support process.','Learner reflection','Ask where additional context would reduce duplicate work.','Context agreed'],
['EV-11','DEV-04','Week 2','Process improvement','Suggested a small experiment to clarify a mock escalation form.','Peer observation','Discuss the hypothesis, baseline and feedback plan.','Context needed'],
['EV-12','DEV-04','Week 2','Mentoring & collaboration','Asked a peer for feedback on the proposed experiment.','Learner reflection','Invite reflection on how the plan changed.','Context agreed'],
['EV-13','DEV-05','Week 1','Mentoring & collaboration','Helped coordinate a fictional learning discussion.','Learner reflection','Discuss ways to make participation voluntary and inclusive.','Context agreed'],
['EV-14','DEV-05','Week 2','Learning & practice','Requested feedback on a practice facilitation agenda.','Peer observation','Agree a safe opportunity to rehearse.','Context needed'],
['EV-15','DEV-05','Week 2','Knowledge sharing','Prepared a draft list of useful onboarding resources.','Learner reflection','Invite the learner to check source relevance and gaps.','Context agreed'],
['EV-16','DEV-06','Week 1','Process improvement','Outlined a hypothetical contact-pattern analysis exercise.','Learner reflection','Discuss the difference between correlation and causation.','Context agreed'],
['EV-17','DEV-06','Week 2','Learning & practice','Practised explaining assumptions in a mock operational report.','Peer observation','Ask which assumptions should be made explicit.','Context needed'],
['EV-18','DEV-06','Week 2','Knowledge sharing','Shared a fictional example of a concise weekly report.','Learner reflection','Discuss readability and context.','Context agreed']
].map(([id,personId,period,category,summary,source,prompt,context])=>({id,personId,period,category,summary,source,prompt,context,shared:true}));
const pathways=[{name:'Technical specialist',description:'Explore technical depth, documentation and collaboration.',experiences:['Shadow a consenting technical specialist during a fictional case review','Practise an integration troubleshooting scenario in a sandbox','Draft and test a reusable runbook'],outcome:'Reflect on what was learned and choose further learning with a mentor.'},{name:'People leadership',description:'Explore coaching, inclusive facilitation and communication through safe voluntary practice.',experiences:['Observe a consenting mentor’s mock coaching session','Facilitate a practice retrospective with voluntary participants','Prepare a development conversation outline'],outcome:'Discuss feedback and personal interest; no leadership selection or readiness determination.'},{name:'Operations improvement',description:'Explore evidence-led problem framing, experiments and change communication.',experiences:['Map a fictional process and identify an information gap','Design a small experiment with a baseline and acceptance criteria','Present a mock outcome report with assumptions and limitations'],outcome:'Discuss the results and choose a next learning experience together.'}];
const actions=[
{id:'ACT-01',personId:'DEV-01',title:'Practise writing a troubleshooting guide',skill:'Knowledge sharing',owner:'Learner & coach',target:'Week 3',support:'Protected practice time and example material',state:'In progress'},
{id:'ACT-02',personId:'DEV-01',title:'Review a mock integration scenario with mentor',skill:'Technical problem solving',owner:'Learner & mentor',target:'Week 4',support:'Consent from mentor and sandbox access',state:'Planned'},
{id:'ACT-03',personId:'DEV-02',title:'Facilitate a practice retrospective',skill:'Coaching & facilitation',owner:'Learner & coach',target:'Week 2',support:'Volunteer participants and feedback',state:'Completed'},
{id:'ACT-04',personId:'DEV-02',title:'Review coaching conversation prompts',skill:'Communication',owner:'Learner & mentor',target:'Week 3',support:'Mock scenario, no private employee data',state:'In progress'},
{id:'ACT-05',personId:'DEV-03',title:'Test a fictional runbook in a sandbox',skill:'Technical problem solving',owner:'Learner & mentor',target:'Week 3',support:'Sandbox and test case',state:'In progress'},
{id:'ACT-06',personId:'DEV-04',title:'Draft a baseline for a small experiment',skill:'Process improvement',owner:'Learner & coach',target:'Week 3',support:'Protected analysis time',state:'Planned'},
{id:'ACT-07',personId:'DEV-05',title:'Observe a practice coaching session',skill:'Coaching & facilitation',owner:'Learner & mentor',target:'Week 3',support:'Consent and fictional discussion prompts',state:'Planned'},
{id:'ACT-08',personId:'DEV-05',title:'Write a practice facilitation agenda',skill:'Planning',owner:'Learner & coach',target:'Week 2',support:'Agenda template and peer feedback',state:'Completed'},
{id:'ACT-09',personId:'DEV-06',title:'Explain data assumptions in a mock report',skill:'Communication',owner:'Learner & mentor',target:'Week 3',support:'Fictional dataset and safe feedback session',state:'In progress'}];
const actionStates=['Planned','In progress','Completed','Paused'];
const clone=x=>JSON.parse(JSON.stringify(x));
function evidenceFor(records,id,opts={}){return records.filter(e=>e.personId===id&&(!opts.category||opts.category==='All categories'||e.category===opts.category)&&(!opts.context||opts.context==='All context'||e.context===opts.context));
}
function setContext(e,context){if(e.context==='Withdrawn'&&context!=='Withdrawn')throw Error('Withdrawn record is closed in this session');
  if(!['Context agreed','Context needed','Withdrawn'].includes(context))throw Error('Invalid context');
  e.context=context;
  if(context==='Withdrawn')e.shared=false;
  return e;
}
function setShared(e,shared){if(shared&&e.context==='Withdrawn')throw Error('Withdrawn record must be reconstructed with consent; cannot re-share in demo');
  e.shared=!!shared;
  return e;
}
function eligibleEvidence(e){return e.shared&&e.context==='Context agreed';}
function createPlan(actionInput,id){const {personId,title,skill,target,support,owner}=actionInput;
  const person=people.find(p=>p.id===personId);
  if(!person||typeof title!=='string'||!title.trim()||title.length>100||!skills.includes(skill)||!['Week 1','Week 2','Week 3','Week 4','Week 5','Week 6'].includes(target)||!['Learner & coach','Learner & mentor'].includes(owner)||typeof support!=='string'||!support.trim()||support.length>150)throw Error('Invalid fictional action');
  return {id,personId,title:title.trim(),skill,owner,target,support:support.trim(),state:'Planned'};
}
function updateAction(a,state){if(!actionStates.includes(state))throw Error('Invalid action state');a.state=state;return a;}
function summary(ps,es,as){return {people:ps.length,evidence:es.length,shared:es.filter(eligibleEvidence).length,contextNeeded:es.filter(e=>e.shared&&e.context==='Context needed').length,actions:as.length,complete:as.filter(a=>a.state==='Completed').length,open:as.filter(a=>a.state!=='Completed').length,byCategory:categories.map(category=>({category,count:es.filter(e=>e.category===category&&eligibleEvidence(e)).length}))};
}
function coachBrief(person,records,plans,selectedIds){const chosen=records.filter(e=>e.personId===person.id&&eligibleEvidence(e)&&selectedIds.includes(e.id));
  const active=plans.filter(a=>a.personId===person.id);
  return {id:person.id,name:person.name,focus:person.interest,agenda:['Invite the learner to set the agenda and share their perspective.','Review agreed evidence and clarify context without drawing performance conclusions.','Discuss a voluntary practice opportunity and what support would help.','Agree next check-in and whether any records should be corrected or withdrawn.'],evidence:chosen.map(e=>({id:e.id,summary:e.summary,source:e.source,prompt:e.prompt})),actions:active.map(a=>({id:a.id,title:a.title,target:a.target,owner:a.owner,state:a.state,support:a.support})),limitations:'Fictional, template-generated discussion guide only. No scoring, ranking, inferred readiness, promotion or employment recommendation.'};
}
function briefText(b){return ['DEVELOPMENT CONVERSATION — FICTIONAL SCENARIO',`${b.name} | ${b.id}`,`Self-selected focus: ${b.focus}`,'','AGENDA',...b.agenda.map((x,i)=>`${i+1}. ${x}`),'','CONTEXT-AGREED EVIDENCE (selected)',...(b.evidence.length?b.evidence.map(e=>`${e.id} · ${e.summary}\nSource: ${e.source}\nQuestion: ${e.prompt}`):['No context-agreed evidence selected. Ask the learner what they want to discuss.']),'','DEVELOPMENT ACTIONS',...(b.actions.length?b.actions.map(a=>`${a.id}: ${a.title} — ${a.state}; ${a.target}; ${a.owner}\nSupport: ${a.support}`):['No shared actions yet. Agree a voluntary next step.']),'',b.limitations].join('\n');}
function csv(records){const quote=x=>'"'+String(x??'').replace(/"/g,'""')+'"';
  return [['Evidence ID','Fictional person ID','Period','Category','Description','Source','Context status'],...records.filter(eligibleEvidence).map(e=>[e.id,e.personId,e.period,e.category,e.summary,e.source,e.context])].map(r=>r.map(quote).join(',')).join('\n');
}
function capacity(n,before,after){if(![n,before,after].every(x=>Number.isFinite(x)&&x>=0))throw Error('Invalid scenario');
  return {baseline:n*before/60,assisted:n*after/60,released:n*(before-after)/60};
}
const api={people,categories,skills,entries,pathways,actions,actionStates,clone,evidenceFor,setContext,setShared,eligibleEvidence,createPlan,updateAction,summary,coachBrief,briefText,csv,capacity};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.Talent=api;
})(typeof window!=='undefined'?window:globalThis);
