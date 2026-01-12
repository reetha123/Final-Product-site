import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-single-listview',
  imports: [],
  templateUrl: './single-listview.html',
  styleUrl: './single-listview.css',
})
export class SingleListview {
singleproduct:any;
constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){}
ngOnInit()
{
  const
  productid=this.route.snapshot.paramMap.get('titileid');
  if(productid)
  {
    this.apiservice.getsingleProduct(productid).subscribe((data)=>{
      this.singleproduct=data;
      this.cdr.detectChanges();

    });
  }
}
}
