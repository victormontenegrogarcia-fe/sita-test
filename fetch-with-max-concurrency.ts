import { from, of } from 'rxjs';
import { fromFetch } from 'rxjs/fetch';
import { catchError, map, mergeMap, switchMap, toArray } from 'rxjs/operators';

/**
 * TEST STRATEGY
 * 1. Mocking: Assuming we use 'Jest' instead of 'Karma', use 'jest.spyOn(global, 'fetch')' to intercept network requests.
 * 2. Concurrency: Validate that 'fetch' calls do not exceed the 'maxConcurrency' limit during the execution flow.
 * 3. Integrity: Ensure the resulting array matches the order of the input URLs regardless of individual request duration.
 */
export function fetchWithMaxConcurrency(urls: string[], maxConcurrency: number) {
  return from(urls).pipe(
    mergeMap((url, index) => {
      return fromFetch(url).pipe(
        switchMap((response) => {
          if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
          }
          return response.json();
        }),
        map((data) => ({ index, data, error: null })),
        catchError((err) => of({ index, data: null, error: err.message })),
      );
    }, maxConcurrency),
    toArray(),
    map((results) => {
      return results
        .sort((a, b) => a.index - b.index)
        .map((r) => (r.error ? `Error: ${r.error}` : r.data));
    }),
  );
}
