import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WalletAuthComponent } from './wallet-auth.component';

describe('WalletAuthComponent', () => {
  let component: WalletAuthComponent;
  let fixture: ComponentFixture<WalletAuthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WalletAuthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WalletAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
