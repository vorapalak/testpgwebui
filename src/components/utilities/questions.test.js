describe('questions', function () {
  var target

  beforeEach(module('utilityModule.questions'))
  beforeEach(inject(function (_questions_) {
    target = _questions_
  }))

  describe('isPG', function () {
    describe('when type is PG Section', function () {
      it('should return true', function () {
        expect(target.isPG('PG Section')).toBe(true)
      })
    })
    describe('when type is PG Overall', function () {
      it('should return true', function () {
        expect(target.isPG('PG Overall')).toBe(true)
      })
    })
    describe('when type is PG Question', function () {
      it('should return true', function () {
        expect(target.isPG('PG Question')).toBe(true)
      })
    })
    describe('when type is something else', function () {
      it('should return false', function () {
        expect(target.isPG('CAHPS Question')).toBe(false)
      })
    })
  })

  describe('isCahps', function () {
    describe('when type is CAHPS Question', function () {
      it('should return true', function () {
        expect(target.isCahps('CAHPS Question')).toBe(true)
      })
    })
    describe('when type is CAHPS Domain', function () {
      it('should return true', function () {
        expect(target.isCahps('CAHPS Domain')).toBe(true)
      })
    })
    describe('when type is CAHPS Overall', function () {
      it('should return true', function () {
        expect(target.isCahps('CAHPS Overall')).toBe(true)
      })
    })
    describe('when type is Global Survey Items', function () {
      it('should return true', function () {
        expect(target.isCahps('Global Survey Items')).toBe(true)
      })
    })
    describe('when type is Global', function () {
      it('should return true', function () {
        expect(target.isCahps('Global')).toBe(true)
      })
    })
    describe('when type is something else', function () {
      it('should return false', function () {
        expect(target.isCahps('PG Question')).toBe(false)
      })
    })
  })
})
