// The church year, worked out from the date of Easter, so it is right every year.
const DAY=864e5,at=(y,m,d)=>new Date(y,m,d,12),add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
export function easter(y){const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return at(y,(n/31|0)-1,n%31+1)}
export function advent(y){const x=at(y,11,24);return add(x,-x.getDay()-21)} // fourth Sunday before Christmas
const C={purple:{ink:'#5b1a8a',dk:'#2a0a4a'},gold:{ink:'#8a5a00',dk:'#4f3203'},green:{ink:'#0b6b36',dk:'#04301c'},red:{ink:'#b3130f',dk:'#5a0606'}};
export function seasonOf(D){const d=at(D.getFullYear(),D.getMonth(),D.getDate()),y=d.getFullYear(),E=easter(y),n=Math.round((d-E)/DAY),md=(d.getMonth()+1)*100+d.getDate();
  const s=(id,name,c)=>({id,name,...C[c]});
  if(md>=1225||md<106)return s('christmas','Christmas season','gold');
  if(d>=advent(y))return s('advent','Advent season','purple');
  if(md<=110)return s('epiphany','Epiphany: season of light','gold');
  if(n<-46)return s('epiphany','Epiphany: season of light','green');
  if(n<-7)return s('lent','Lent: season of return','purple');
  if(n<0)return s('holyweek','Holy Week','red');
  if(n<49)return s('easter','Easter season','gold');
  if(n<56)return s('pentecost','Pentecost: season of the Spirit','red');
  return s('growing','Season of growth','green')}
