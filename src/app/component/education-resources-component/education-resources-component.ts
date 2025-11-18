import { Component, OnInit } from '@angular/core';
import { EducationResourceService } from '../../service/education-resource-service';
import { SiteData } from '../../model/site-data';
import { SiteDataService } from '../../service/site-data-service';
import { EducationResource } from '../../model/education-resource';

@Component({
  selector: 'app-education-resources-component',
  imports: [],
  templateUrl: './education-resources-component.html',
  styleUrl: './education-resources-component.css',
})
export class EducationResourcesComponent implements OnInit {
  educationResources: EducationResource[] = new Array<EducationResource>();
  public siteData: SiteData | undefined;

  constructor(public educationResourceService: EducationResourceService, public siteDataService: SiteDataService) { }

  ngOnInit(): void {
    this.siteDataService.getSiteData().subscribe((siteData: SiteData) => {
      this.educationResourceService.getEducationResources(siteData?.style).subscribe((educationResources: EducationResource[]) => {
        this.educationResources = educationResources;
      });
    });
  }
}

