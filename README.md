# capacitor-raw-http

Capacitor plugin for posting raw binary file data via native HTTP

## Install

To use npm

```bash
npm install capacitor-raw-http
````

To use yarn

```bash
yarn add capacitor-raw-http
```

Sync native files

```bash
npx cap sync
```

## API

<docgen-index>

* [`postFile(...)`](#postfile)
* [Type Aliases](#type-aliases)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### postFile(...)

```typescript
postFile(options: { url: string; filePath: string; headers?: Record<string, string>; }) => Promise<{ status: number; data: string; }>
```

| Param         | Type                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------- |
| **`options`** | <code>{ url: string; filePath: string; headers?: <a href="#record">Record</a>&lt;string, string&gt;; }</code> |

**Returns:** <code>Promise&lt;{ status: number; data: string; }&gt;</code>

--------------------


### Type Aliases


#### Record

Construct a type with a set of properties K of type T

<code>{ [P in K]: T; }</code>

</docgen-api>
