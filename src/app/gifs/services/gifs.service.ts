import { GiphyItem } from './../interfaces/giphy.interfaces';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { environment } from '../../../environments/environment.development';

@Injectable({providedIn: 'root'})
export class ServiceNameService {
    private http = inject(HttpClient);

    constructor() { 
        this.loadTrendingGifs();
    }

    loadTrendingGifs(){
        this.http.get<GiphyResponse>(`${environment.giphyBaseUrl}/stickers/trending`, {
            api_key: environment.giphyApiKey,
        })
    }
    
}