import { inputBinding, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProgressInfo } from './progress-info';
import { InfoState } from './progress-info.interface';

describe('ProgressInfo', () => {
    let infoState: WritableSignal<InfoState>;
    let fixture: ComponentFixture<ProgressInfo>;

    const text = (): string => fixture.nativeElement.textContent;
    const bar = (): HTMLElement => fixture.nativeElement.querySelector('ids-progress');

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ProgressInfo],
            providers: [provideTranslateService({})],
        }).compileComponents();

        infoState = signal<InfoState>({ type: 'init' });
        fixture = TestBed.createComponent(ProgressInfo, { bindings: [inputBinding('infoState', infoState)] });
        await fixture.whenStable();
    });

    it('should show the mesh label and an indeterminate bar on init', () => {
        expect(text()).toContain('tool.generation.progress.meshGeneration');
        expect(text()).not.toContain('%');
        expect(bar().hasAttribute('aria-valuenow')).toBe(false);
    });

    it('should show the overall percent and the current sector', async () => {
        infoState.set({ type: 'progress', sectorName: 'Twarz', sectorNumber: 2, sectorCount: 5, fraction: 0.429 });
        await fixture.whenStable();

        expect(text()).toContain('tool.generation.progress.generating');
        expect(text()).toContain('43%');
        expect(text()).toContain('tool.generation.progress.sector');
        expect(text()).toContain('Twarz');
        expect(bar().getAttribute('aria-valuenow')).toBe('43');
    });

    it('should show the summary without a bar when done', async () => {
        infoState.set({ type: 'done', tileCount: 1234, sectorCount: 2 });
        await fixture.whenStable();

        expect(text()).toContain('tool.generation.progress.done');
        expect(text()).toContain('tool.generation.progress.summary');
        expect(text()).not.toContain('%');
        expect(bar()).toBeNull();
        expect(fixture.nativeElement.hasAttribute('data-done')).toBe(true);
    });
});
