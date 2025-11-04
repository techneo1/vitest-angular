import {
    Type,
    provideExperimentalZonelessChangeDetection,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';

export async function render<T>(cmpType: Type<T>) {
    TestBed.configureTestingModule({
        providers: [provideExperimentalZonelessChangeDetection()],
    });

    const fixture = TestBed.createComponent(cmpType);
    await fixture.whenStable();

    return {
        fixture,
        async setInputs(inputs: Record<string, unknown>) {
            for (const [key, value] of Object.entries(inputs)) {
                fixture.componentRef.setInput(key, value);
            }
            await fixture.whenStable();
        },
    };
}
