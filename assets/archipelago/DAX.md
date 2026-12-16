# Measure catalogue

## Raw mode

```dax
IF(SELECTEDVALUE('Basis'[basis], "Weighted") = "Raw", 1, 0)
```

## Interviews

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(COUNTROWS('responses'), KEEPFILTERS('Periods'[wave] = w))
```

## Weighted base

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(SUM('responses'[weight]), KEEPFILTERS('Periods'[wave] = w))
```

## Users

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(DISTINCTCOUNT('relations'[rid]), KEEPFILTERS('Periods'[wave] = w))
```

## Relationships

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(COUNTROWS('relations'), KEEPFILTERS('Periods'[wave] = w))
```

## Weighted users

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(SUMX(SUMMARIZE('relations', 'responses'[rid], 'responses'[weight]), 'responses'[weight]), KEEPFILTERS('Periods'[wave] = w))
```

## Reach

```dax
IF([Raw mode] = 1, DIVIDE([Users],[Interviews]), DIVIDE([Weighted users],[Weighted base]))
```

## Primary share

```dax
CALCULATE([Reach], KEEPFILTERS('relations'[primary_flag] = 1))
```

## User base

```dax
IF([Raw mode] = 1, [Users], [Weighted users])
```

## Multi-bank

```dax
DIVIDE(CALCULATE([User base], KEEPFILTERS('responses'[bank_count] > 1)), [User base])
```

## Banks per user

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(DIVIDE(SUMX(SUMMARIZE('relations', 'responses'[rid], 'responses'[weight], 'responses'[bank_count]), 'responses'[bank_count] * IF([Raw mode] = 1, 1, 'responses'[weight])), [User base]), KEEPFILTERS('Periods'[wave] = w))
```

## Awareness

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('funnel', NOT ISBLANK('funnel'[aware]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('funnel'[aware]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Consideration

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('funnel', NOT ISBLANK('funnel'[consider]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('funnel'[consider]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Usage

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('funnel', NOT ISBLANK('funnel'[used]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('funnel'[used]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Trial conversion

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('funnel', NOT ISBLANK('funnel'[used]) && ('funnel'[consider] = 1)) RETURN DIVIDE(SUMX(b, ('funnel'[used]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Wallet %

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[wallet]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[wallet]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Complaints

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[complaint]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[complaint]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Resolved %

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[resolved]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[resolved]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Switch risk

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[switching]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[switching]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Ease

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[ces]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[ces]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Trust score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[trust]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[trust]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Service score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[service]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[service]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Fee score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[fees]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[fees]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## App score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[app]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[app]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Branch score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[branch]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[branch]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## ATM score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[atm]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[atm]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Main status

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[primary_flag]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('relations'[primary_flag]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Promoters

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[nps]) && (TRUE())) RETURN DIVIDE(SUMX(b, (IF('relations'[nps] >= 9,1,0)) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Detractors

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[nps]) && (TRUE())) RETURN DIVIDE(SUMX(b, (IF('relations'[nps] <= 6,1,0)) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## CSAT %

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('relations', NOT ISBLANK('relations'[csat]) && (TRUE())) RETURN DIVIDE(SUMX(b, (IF('relations'[csat] >= 4,1,0)) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## NPS points

```dax
100 * ([Promoters] - [Detractors])
```

## Trust gap

```dax
VAR hi = CALCULATE([NPS points], KEEPFILTERS('relations'[trust] >= 4)) VAR lo = CALCULATE([NPS points], KEEPFILTERS('relations'[trust] IN {1,2,3})) RETURN IF(NOT ISBLANK(hi) && NOT ISBLANK(lo), hi - lo)
```

## Fees gap

```dax
VAR hi = CALCULATE([NPS points], KEEPFILTERS('relations'[fees] >= 4)) VAR lo = CALCULATE([NPS points], KEEPFILTERS('relations'[fees] IN {1,2,3})) RETURN IF(NOT ISBLANK(hi) && NOT ISBLANK(lo), hi - lo)
```

## Service gap

```dax
VAR hi = CALCULATE([NPS points], KEEPFILTERS('relations'[service] >= 4)) VAR lo = CALCULATE([NPS points], KEEPFILTERS('relations'[service] IN {1,2,3})) RETURN IF(NOT ISBLANK(hi) && NOT ISBLANK(lo), hi - lo)
```

## App gap

```dax
VAR hi = CALCULATE([NPS points], KEEPFILTERS('relations'[app] >= 4)) VAR lo = CALCULATE([NPS points], KEEPFILTERS('relations'[app] IN {1,2,3})) RETURN IF(NOT ISBLANK(hi) && NOT ISBLANK(lo), hi - lo)
```

## Branch gap

```dax
VAR hi = CALCULATE([NPS points], KEEPFILTERS('relations'[branch] >= 4)) VAR lo = CALCULATE([NPS points], KEEPFILTERS('relations'[branch] IN {1,2,3})) RETURN IF(NOT ISBLANK(hi) && NOT ISBLANK(lo), hi - lo)
```

## ATM gap

```dax
VAR hi = CALCULATE([NPS points], KEEPFILTERS('relations'[atm] >= 4)) VAR lo = CALCULATE([NPS points], KEEPFILTERS('relations'[atm] IN {1,2,3})) RETURN IF(NOT ISBLANK(hi) && NOT ISBLANK(lo), hi - lo)
```

## Ownership

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('products', NOT ISBLANK('products'[owned]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('products'[owned]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Familiarity

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('products', NOT ISBLANK('products'[aware]) && (TRUE())) RETURN DIVIDE(SUMX(b, ('products'[aware]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Active owners

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('products', NOT ISBLANK('products'[active]) && ('products'[owned] = 1)) RETURN DIVIDE(SUMX(b, ('products'[active]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Monthly uses

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('products', NOT ISBLANK('products'[frequency]) && ('products'[owned] = 1)) RETURN DIVIDE(SUMX(b, ('products'[frequency]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Product score

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('products', NOT ISBLANK('products'[satisfaction]) && ('products'[owned] = 1)) RETURN DIVIDE(SUMX(b, ('products'[satisfaction]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Intent %

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(VAR rawMode = [Raw mode] = 1 VAR b = FILTER('products', NOT ISBLANK('products'[intent]) && ('products'[owned] = 0)) RETURN DIVIDE(SUMX(b, ('products'[intent]) * IF(rawMode, 1, RELATED('responses'[weight]))), SUMX(b, IF(rawMode, 1, RELATED('responses'[weight])))), KEEPFILTERS('Periods'[wave] = w))
```

## Eligible rows

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(COUNTROWS('products'), KEEPFILTERS('Periods'[wave] = w))
```

## Prospects

```dax
CALCULATE([Eligible rows], KEEPFILTERS('products'[owned] = 0), KEEPFILTERS('products'[intent] = 1))
```

## Complaint n

```dax
CALCULATE([Relationships], KEEPFILTERS('relations'[complaint] = 1))
```

## Comment n

```dax
CALCULATE([Relationships], KEEPFILTERS('relations'[comment] <> ""))
```

## Comment rate

```dax
DIVIDE([Comment n],[Relationships])
```

## Comment NPS

```dax
CALCULATE([NPS points], KEEPFILTERS('relations'[comment] <> ""))
```

## Effective n

```dax
VAR w = MAX('Periods'[wave]) RETURN CALCULATE(DIVIDE([Weighted base]^2,SUMX('responses','responses'[weight]^2)), KEEPFILTERS('Periods'[wave] = w))
```

## Small cell

```dax
IF([Relationships] > 0, IF([Relationships] < 30, 1, 0))
```

## Bank rank

```dax
IF(ISINSCOPE('banks'[name]) && NOT ISBLANK([NPS points]), RANKX(FILTER(ALLSELECTED('banks'[name]), NOT ISBLANK([NPS points])), ROUND([NPS points], 3), , DESC, Dense))
```

## NPS QoQ

```dax
VAR prevWave = MAX('Periods'[wave]) - 1 VAR priorScore = CALCULATE([NPS points], REMOVEFILTERS('Periods'), 'Periods'[wave] = prevWave) RETURN IF(NOT ISBLANK(priorScore) && NOT ISBLANK([NPS points]), [NPS points] - priorScore)
```

## NPS YoY

```dax
VAR prevWave = MAX('Periods'[wave]) - 4 VAR priorScore = CALCULATE([NPS points], REMOVEFILTERS('Periods'), 'Periods'[wave] = prevWave) RETURN IF(NOT ISBLANK(priorScore) && NOT ISBLANK([NPS points]), [NPS points] - priorScore)
```

## Selection

```dax
MAX('Periods'[quarter]) & "  /  " & SELECTEDVALUE('banks'[name], "Multiple banks") & "  /  " & IF([Raw mode] = 1, "Raw", "Weighted")
```
