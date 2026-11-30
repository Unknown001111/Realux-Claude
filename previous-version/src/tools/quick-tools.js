// Homepage presets. Advanced definitions remain in config.js for a future Tools route.
import {emi,area} from './calculations.js';
export const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const number = n => new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(n);
export const compactMoney = n => n>=1e7 ? `₹${number(n/1e7)} cr` : `₹${number(n/1e5)} lakh`;
// Real-world yardsticks for the area converter: a car bay is 2.5 m x 5.5 m, a badminton court 13.4 m x 6.1 m.
export const BAY_SQM=2.5*5.5, COURT_SQM=13.4*6.1;
export const quickTools = [
 {id:'emi',title:'Home loan EMI',tab:'Loan EMI',blurb:'Monthly repayment',description:'Estimate your monthly home loan repayment.',fields:[
  {key:'principal',label:'Loan amount',min:500000,max:20000000,step:100000,value:5000000,format:compactMoney,presets:[2500000,5000000,7500000,10000000,15000000],presetLabel:n=>n>=1e7?`${number(n/1e7)} cr`:`${number(n/1e5)}L`},
  {key:'years',label:'Tenure',min:5,max:30,step:1,value:20,format:n=>`${n} years`,presets:[10,15,20,25,30],presetLabel:n=>`${n} yr`},
  {key:'rate',label:'Interest rate',min:5,max:15,step:.25,value:8.5,format:n=>`${number(n)}%`}
 ],calculate:v=>emi(v.principal,v.rate,v.years)},
 {id:'area',title:'Area converter',tab:'Area',blurb:'Square feet to metres',description:'Understand floor and land area at a glance.',fields:[
  {key:'value',label:'Area',min:100,max:10000,step:50,value:1000,format:n=>`${number(n)} sq ft`,presets:[500,1000,1500,2500,5000],presetLabel:n=>number(n)}
 ],calculate:v=>({sqft:v.value,sqm:area(v.value,'sqft','sqm'),sqyd:area(v.value,'sqft','sqyd')})}
];
