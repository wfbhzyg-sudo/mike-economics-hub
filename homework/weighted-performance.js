import {assessmentCategories,categoryOf} from './assessment-category.js';
import {scoreBand} from './score-bands.js';

export function weightedPerformance(assignments,grades){
  const buckets=new Map(assessmentCategories.map(category=>[category.id,{...category,count:0,sum:0}]));
  for(const assignment of assignments){
    const grade=grades.get(assignment.id);
    if(!grade||grade.absent||!Number.isFinite(grade.total)||grade.total<0||!Number.isFinite(grade.maxPoints)||grade.maxPoints<=0)continue;
    const bucket=buckets.get(categoryOf(assignment).id);
    bucket.count++;
    bucket.sum+=100*grade.total/grade.maxPoints;
  }
  let weighted=0,weight=0;
  const breakdown=[];
  for(const {id,label,count,sum,weight:share} of buckets.values()){
    if(count){weighted+=sum/count*share;weight+=share;}
    breakdown.push({id,label,weight:share,count,average:count?Math.round(sum/count*10)/10:null});
  }
  return {index:weight?scoreBand(weighted/weight):null,weight,breakdown};
}
