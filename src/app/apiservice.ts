import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) { }
  private productsCache: any;

  getProduct(): Observable<any> {
    if (this.productsCache) {
      return of(this.productsCache);
    }
    return this.http.get("https://dummyjson.com/products").pipe(
      tap(data => this.productsCache = data)
    );
  }
  getsingleProduct(id: string) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
}
