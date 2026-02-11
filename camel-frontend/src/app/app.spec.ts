import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';

describe('App Form Validation', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, ReactiveFormsModule],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('legyen érvénytelen a form, ha a név üres', () => {
    component.camelForm.controls['name'].setValue('');
    expect(component.camelForm.valid).toBeFalsy();
  });

  it('legyen érvénytelen, ha a púpok száma nem 1 vagy 2', () => {
    const humpCount = component.camelForm.controls['humpCount'];

    humpCount.setValue(3);
    expect(humpCount.valid).toBeFalsy();

    humpCount.setValue(0);
    expect(humpCount.valid).toBeFalsy();

    humpCount.setValue(2);
    expect(humpCount.valid).toBeTruthy();
  });

  it('legyen érvénytelen a név, ha rövidebb 2 karakternél', () => {
    const name = component.camelForm.controls['name'];
    name.setValue('A');
    expect(name.valid).toBeFalsy();
  });
});