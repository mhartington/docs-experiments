---
title: ngxtension
description: 'What is ngxtensions'
---

## Why ngxtension? ✨

- 📦 **Feature Rich**  
  50+ utilities for modern Angular development
- 🚀 **Modern Angular**  
  Built for Angular's latest features including signals, standalone components, and the new control flow
- ⚡ **Performance**  
  Optimized utilities that leverage Angular's change detection and signals system
- 🛠️ **Developer Experience**  
  Intuitive APIs that reduce boilerplate and improve code readability
- 🌳 **Tree-shakable**  
  Only import what you need, keeping your bundle size minimal
- 🔄 **Type-safe**  
  Full TypeScript support with excellent type inference
- 🎯 **Focused**  
  Each utility solves a specific problem without unnecessary complexity
- 📚 **Well Documented**  
  Comprehensive documentation with examples and interactive demos
- 🔌 **Extensible**  
  Easy to extend and customize for your specific use cases


## What does **ngxtension** offer? 🚀

### Signal Utilities

- [connect](/utilities/signals/connect/) — Connect everything to everything
- [derivedFrom](/utilities/signals/derived-from/) — combineLatest with signals support
- [explicitEffect](/utilities/signals/explicit-effect/) — effect with explicit dependencies
- [createNotifier](/utilities/signals/create-notifier/) — the tick you're missing
- [signalSlice](/utilities/signals/signal-slice/) — tasty sliced state management
- [toLazySignal](/utilities/signals/to-lazy-signal/) — defer signal's eager execution
- [toObservableSignal](/utilities/signals/to-observable-signal/) — convert observable to signal
- [mergeFrom](/utilities/signals/merge-from/) — merge multiple signals
- [computedPrevious](/utilities/signals/computed-previous/) — access previous signal value


### Router Utilities

- [linkedQueryParam](/utilities/injectors/linked-query-param/) — bidirectional query parameter binding
- [injectQueryParams](/utilities/injectors/inject-query-params/) — inject signal route query params
- [injectParams](/utilities/injectors/inject-params/) — inject signal route params
- [injectRouteData](/utilities/injectors/inject-route-data/) — inject data from the current route
- [injectRouteFragment](/utilities/injectors/inject-route-fragment/) — inject route fragment as signal
- [injectNavigationEnd](/utilities/injectors/navigation-end/) — listen to navigation end events


### Injector Utilities

- [injectLazy](/utilities/injectors/inject-lazy/) — Lazy inject your lazy services
- [createInjectionToken](/utilities/injectors/create-injection-token/) — cool InjectionToken creation
- [injectDestroy](/utilities/injectors/inject-destroy/) — destroy$ you don't have to unsub
- [injectNetwork](/utilities/injectors/inject-network/) — track the current network state
- [injectIsIntersecting](/utilities/injectors/inject-is-intersecting/) — listen when element intersects
- [injectLocalStorage](/utilities/injectors/inject-local-storage/) — inject localStorage as signal
- [injectTextSelection](/utilities/injectors/inject-text-selection/) — inject text selection as signal
- [injectInputs](/utilities/injectors/inject-inputs/) — inject component inputs as signals
- [createInjectable](/utilities/injectors/create-injectable/) — create injectable services easily
- [autoEffect](/utilities/injectors/auto-effect/) — automatic effect management


### RxJS Operators

- [debug](/utilities/operators/debug/) — log stream inputs and transformed outputs
- [filterArray](/utilities/operators/filter-array/) — filter array emitted by the stream
- [filterNil](/utilities/operators/filter-nil/) — filter out null and undefined values
- [mapArray](/utilities/operators/map-array/) — map array emitted by the stream
- [mapSkipUndefined](/utilities/operators/map-skip-undefined/) — skip undefined on map
- [poll](/utilities/operators/poll/) — poll a stream every "period" milliseconds
- [reduceArray](/utilities/operators/reduce-array/) — reduce array emitted by the stream
- [whenDocumentVisible](/utilities/operators/when-document-visible/) — emit only when document is visible
- [deriveLoading](/utilities/operators/derive-loading/) — derive loading state from streams
- [takeLatestFrom](/utilities/operators/take-latest-from/) — take latest value from multiple streams


### Forms

- [ifValidator / ifAsyncValidator](/utilities/forms/if-validator/) — apply sync/async conditional form validation
- [controlValueAccessor](/utilities/forms/control-value-accessor/) — create custom form controls
- [controlError](/utilities/forms/control-error/) — handle form control errors
- [formEvents](/utilities/forms/form-events/) — enhanced form event handling


### Pipes

- [repeatPipe](/utilities/pipes/repeat-pipe/) — repeat pipe for template iteration
- [call/apply](/utilities/pipes/call-apply/) — call and apply functions in templates


### Effects & Lifecycle

- [createEffect](/utilities/stores/create-effect/) — standalone version of NgRx ComponentStore Effect
- [effectOnceIf](/utilities/effects/effect-once-if/) — run effect once when condition is met
- [rxEffect](/utilities/operators/rx-effect/) — utility to create a side effect with rxjs


### Directives

- [clickOutside](/utilities/directives/click-outside/) — track when clicked outside an element
- [repeat](/utilities/directives/repeat/) — extension for an effective NgFor iteration
- [resize](/utilities/directives/resize/) — track element/host resizing
- [TrackById / TrackByProp](/utilities/directives/trackby-id-prop/) — efficient iteration with trackby id or prop


### Components

- [hostBinding](/utilities/components/host-binding/) — signal counterpart of @HostBinding API
- [svgSprite](/utilities/components/svg-sprite/) — SVG sprite management
- [Gesture](/utilities/gesture/intro/) — collection of Gestures to bind mouse and touch events


### Miscellaneous

- [createSingletonProxy](/utilities/miscellaneous/singleton-proxy/) — lazy create singleton instance of a given class
- [call/apply](/utilities/miscellaneous/call-apply/) — call and apply functions safely
- [intl](/utilities/intl/intl/) — internationalization utilities
- [mergeHttpContext](/utilities/http/merge-http-context/) — merge HTTP context providers


### Quick Start 🚀

#### Install ngxtension

```shell
npm install ngxtension
pnpm add ngxtension
yarn add ngxtension
```

#### Import and use

Import only what you need. **ngxtension** is built with tree-shaking in mind.

```angular-ts
import { linkedQueryParam, paramToNumber } from 'ngxtension/linked-query-param';
import { derivedFrom } from 'ngxtension/derived-from';

@Component({
	template: `
		<input [(ngModel)]="searchQuery" />

		@for (result of results(); track result.id) {
			<div>{{ result.title }}</div>
		}

		<pagination [(page)]="pageNumber" />
	`,
})
export class MyComponent {
	readonly searchQuery = linkedQueryParam('search');
	readonly pageNumber = linkedQueryParam('page', {
		parse: paramToNumber({ defaultValue: 1 }),
	});

	readonly results = derivedFrom([this.searchQuery], pipe(
		switchMap((query) => this.searchService.search(query)),
	));
}
```
