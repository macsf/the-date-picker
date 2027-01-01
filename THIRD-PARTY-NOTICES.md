# Third-Party Notices

The Date Picker (`the-date-picker`) includes or is derived from the third-party
software listed below. Each component keeps its own license. The copyright
notices and license terms are reproduced here as each license requires.

The project's own code is licensed under the MIT License (see `LICENSE`).
Holiday data is licensed separately (see `NOTICE`).

## Runtime dependencies (bundled into `dist/`)

### date-fns 4.4.0

- License: MIT
- Copyright (c) 2021 Sasha Koss and Lesha Koss
- Upstream: https://github.com/date-fns/date-fns

### chrono-node 2.10.3

- License: MIT
- Copyright (c) 2014 Wanasit Tanakitrungruang
- Upstream: https://github.com/wanasit/chrono

## Build-time data sources (holiday data in `dist/holidays.json`)

### date-holidays 3.39.1

- Code: ISC License
  - Copyright (c) 2015-present, commenthol
- Data (`data/countries/*.yaml`): CC BY-SA 4.0, see `NOTICE`
- Upstream: https://github.com/commenthol/date-holidays

### date-holidays-parser 3.7.0

- License: ISC
- Copyright (c) 2015-present, commenthol
- Upstream: https://github.com/commenthol/date-holidays-parser

### caldate 2.1.0

- License: ISC
- Copyright (c) 2016, commenthol
- Upstream: https://github.com/commenthol/caldate

### prepin 1.0.3

- License: Unlicense (public domain dedication)
- Upstream: https://github.com/commenthol/prepin

## Other build-time dependencies (not shipped in `dist/`)

These packages are used by the date-holidays build step and are not included in the published package.

| Package | Version | License | Copyright |
| --- | --- | --- | --- |
| @hnw/date-tibetan | 1.0.2 | MIT | Copyright (c) 2025 Yoshio HANAWA |
| astronomia | 4.3.0 | MIT | Copyright (c) 2013 Sonia Keys; Copyright (c) 2016 Commenthol |
| date-bengali-revised | 2.1.0 | MIT | Copyright (c) 2018-present commenthol |
| date-chinese | 2.2.0 | MIT | Copyright (c) 2016-present commenthol |
| date-easter | 1.1.0 | MIT | Copyright (c) 2014 commenthol |
| deepmerge | 4.3.1 | MIT | Copyright (c) 2012 James Halliday, Josh Duff, and other contributors |
| jalaali-js | 2.0.1 | MIT | Copyright (c) 2020 Behrang Norouzinia |
| js-yaml | 5.5.0 | MIT | Copyright (C) 2011-2015 by Vitaly Puzrin |
| lodash | 4.18.1 | MIT | Copyright OpenJS Foundation and other contributors; based on Underscore.js, copyright Jeremy Ashkenas |
| moment | 2.31.0 | MIT | Copyright (c) OpenJS Foundation and other contributors |
| moment-timezone | 0.6.6 | MIT | Copyright (c) JS Foundation and other contributors |
| argparse | 3.0.4 | PSF-2.0 | Copyright (c) 2001-2019 Python Software Foundation |

The full text of the MIT License is in `LICENSE`. The full ISC, PSF-2.0 and Unlicense texts are below.

## License texts

### MIT License

The MIT License text applies to each MIT component above. Each component's own copyright line is listed with it. The full text is in `LICENSE`, with the copyright line replaced by the one for that component.

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### ISC License

Applies to date-holidays (code), date-holidays-parser and caldate.

```
Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
```

### PSF-2.0 (Python Software Foundation License Version 2)

Applies to argparse. Copyright notice: "Copyright (c) 2001-2019 Python Software Foundation; All Rights Reserved".

```
PYTHON SOFTWARE FOUNDATION LICENSE VERSION 2

1. This LICENSE AGREEMENT is between the Python Software Foundation
("PSF"), and the Individual or Organization ("Licensee") accessing and
otherwise using this software ("Python") in source or binary form and
its associated documentation.

2. Subject to the terms and conditions of this License Agreement, PSF hereby
grants Licensee a nonexclusive, royalty-free, world-wide license to reproduce,
analyze, test, perform and/or display publicly, prepare derivative works,
distribute, and otherwise use Python alone or in any derivative version,
provided, however, that PSF's License Agreement and PSF's notice of copyright,
i.e., "Copyright (c) 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010,
2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019 Python Software Foundation;
All Rights Reserved" are retained in Python alone or in any derivative version
prepared by Licensee.

3. In the event Licensee prepares a derivative work that is based on
or incorporates Python or any part thereof, and wants to make
the derivative work available to others as provided herein, then
Licensee hereby agrees to include in any such work a brief summary of
the changes made to Python.

4. PSF is making Python available to Licensee on an "AS IS"
basis.  PSF MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PSF MAKES NO AND
DISCLAIMS ANY REPRESENTATION OR WARRANTY OF MERCHANTABILITY OR FITNESS
FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF PYTHON WILL NOT
INFRINGE ANY THIRD PARTY RIGHTS.

5. PSF SHALL NOT BE LIABLE TO LICENSEE OR ANY OTHER USERS OF PYTHON
FOR ANY INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES OR LOSS AS
A RESULT OF MODIFYING, DISTRIBUTING, OR OTHERWISE USING PYTHON,
OR ANY DERIVATIVE THEREOF, EVEN IF ADVISED OF THE POSSIBILITY THEREOF.

6. This License Agreement will automatically terminate upon a material
breach of its terms and conditions.

7. Nothing in this License Agreement shall be deemed to create any
relationship of agency, partnership, or joint venture between PSF and
Licensee.  This License Agreement does not grant permission to use PSF
trademarks or trade name in a trademark sense to endorse or promote
products or services of Licensee, or any third party.

8. By copying, installing or otherwise using Python, Licensee
agrees to be bound by the terms and conditions of this License
Agreement.
```

### Unlicense

Applies to prepin. Released into the public domain. No attribution or notice is required. See https://unlicense.org.
