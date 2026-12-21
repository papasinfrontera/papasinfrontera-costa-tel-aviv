/** Move one image within the gallery, crossing group boundaries without changing explorer sections. */
export function galleryDestination(sizes:readonly number[],group:number,index:number,delta:-1|1):{group:number;index:number}|null {
  if (!Number.isInteger(group)||!Number.isInteger(index)||group<0||group>=sizes.length||index<0||index>=sizes[group]) return null;
  const next=index+delta;
  if(next>=0&&next<sizes[group]) return {group,index:next};
  for(let g=group+delta;g>=0&&g<sizes.length;g+=delta){
    if(sizes[g]>0) return {group:g,index:delta===1?0:sizes[g]-1};
  }
  return null;
}
