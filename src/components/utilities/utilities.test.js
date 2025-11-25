describe('utility', function () {
  beforeEach(module('utilityModule'))
  var $filter

  beforeEach(inject(function (_$filter_) {
    $filter = _$filter_
  }))

  it('should replace Space with Hyphen, & lowercase all', function () {
    var lowercaseFilter = $filter('lowercasehyphenate')
    expect(lowercaseFilter('hello World')).toBe('hello-world')
    expect(lowercaseFilter('Hello World')).toBe('hello-world')
    expect(lowercaseFilter('HELLO WORLD')).toBe('hello-world')
    expect(lowercaseFilter('HELLOWORLD')).toBe('helloworld')
  })

  it('should format data to n decimal points for display', function () {
    var decimalPointFilter = $filter('twoDecimalPointNumber')
    expect(decimalPointFilter(112.1233, 2)).toBe('112.12')
    expect(decimalPointFilter(112.12567, 2)).toBe('112.13')
    expect(decimalPointFilter(112.00000, 2)).toBe('112.00')
    expect(decimalPointFilter(112, 2)).toBe('112.00')
    expect(decimalPointFilter(0, 2)).toBe('0.00')
    expect(decimalPointFilter(0.0000, 2)).toBe('0.00')
    expect(decimalPointFilter(112.5678, 3)).toBe('112.568')
    expect(decimalPointFilter(112.5678, 0)).toBe('113')
    expect(decimalPointFilter(null, 2)).toBe('N/A')
  })

  it('should format data to n decimal points for value', function () {
    var formatNumberFilter = $filter('formatNumber')
    expect(formatNumberFilter(112.1233, 2)).toBe('112.12')
    expect(formatNumberFilter(112.12567, 2)).toBe('112.13')
    expect(formatNumberFilter(112.00000, 2)).toBe('112.00')
    expect(formatNumberFilter(112, 2)).toBe('112.00')
    expect(formatNumberFilter(0, 2)).toBe('0.00')
    expect(formatNumberFilter(0.0000, 2)).toBe('0.00')
    expect(formatNumberFilter(112.5678, 3)).toBe('112.568')
    expect(formatNumberFilter(112.5678, 0)).toBe('113')
    expect(formatNumberFilter(null, 2)).toBe('0.00')
    expect(formatNumberFilter('', 2)).toBe('0.00')
  })

  it('should add spaces between capital letters', function () {
    var titleCaseFilter = $filter('titleCase')
    expect(titleCaseFilter('ThisStringIsGood')).toBe('This String Is Good')
    expect(titleCaseFilter('abc')).toBe('abc')
  })

  it('quarter start date', function() {
    var startQuarterFilter = $filter('GetQuarterStartDate')
    expect(startQuarterFilter(2017,1)).toBe('20170101');
    expect(startQuarterFilter(2017,2)).toBe('20170401');
    expect(startQuarterFilter(2017,3)).toBe('20170701');
    expect(startQuarterFilter(2017,4)).toBe('20171001');
  })

  it('quarter end date', function() {
    var endQuarterFilter = $filter('GetQuarterEndDate')
    expect(endQuarterFilter(2017,1)).toBe('20170331');
    expect(endQuarterFilter(2017,2)).toBe('20170630');
    expect(endQuarterFilter(2017,3)).toBe('20170930');
    expect(endQuarterFilter(2017,4)).toBe('20171231');
  })
})

