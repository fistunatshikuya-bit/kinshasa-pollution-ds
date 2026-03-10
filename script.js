/* script.js */
const ctx=document.getElementById('pollutionChart');

new Chart(ctx,{ 
 type:'bar',
 data:{
  labels:['WHO Safe Level','Kinshasa Average'],
  datasets:[{
   label:'PM2.5 (µg/m³)',
   data:[5,58]
  }]
 },
 options:{
  responsive:true,
  scales:{
   y:{
    beginAtZero:true
   }
  }
 }
});
