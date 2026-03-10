function createInputs(){

let n=document.getElementById("subjects").value;

let container=document.getElementById("subjectInputs");

container.innerHTML="";

for(let i=1;i<=n;i++){

container.innerHTML+=`

<h4>Subject ${i}</h4>

<input type="text" id="name${i}" placeholder="Subject Name">

<input type="number" id="conducted${i}" placeholder="Classes Conducted">

<input type="number" id="attended${i}" placeholder="Classes Attended">

<hr>

`;

}

}



function calculate(){

let n=document.getElementById("subjects").value;

let totalConducted=0;
let totalAttended=0;

let output=`

<table>

<tr>
<th>Subject</th>
<th>Current %</th>
<th>Classes Needed for 65%</th>
<th>Status</th>
</tr>

`;

for(let i=1;i<=n;i++){

let name=document.getElementById("name"+i).value;

let conducted=parseInt(document.getElementById("conducted"+i).value);

let attended=parseInt(document.getElementById("attended"+i).value);

totalConducted+=conducted;
totalAttended+=attended;

let current=(attended/conducted)*100;

/* classes needed for 65 */

let need=Math.ceil((65*conducted-100*attended)/(100-65));

if(need<0){
need=0;
}

let status=current>=65 ? "SAFE" : "LOW";

output+=`

<tr>
<td>${name}</td>
<td>${current.toFixed(2)}%</td>
<td>${need}</td>
<td>${status}</td>
</tr>

`;

}

output+="</table>";

/* overall attendance */

let overall=(totalAttended/totalConducted)*100;

/* classes needed for 75 overall */

let needOverall=Math.ceil((75*totalConducted-100*totalAttended)/(100-75));

if(needOverall<0){
needOverall=0;
}

output+=`

<h3>Overall Attendance: ${overall.toFixed(2)}%</h3>

<h3>Classes needed to reach 75% overall: ${needOverall}</h3>

`;

document.getElementById("results").innerHTML=output;

}