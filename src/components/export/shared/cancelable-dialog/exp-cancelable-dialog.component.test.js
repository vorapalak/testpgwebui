describe('expCancelableDialog', function () {
  const spy = jasmine.createSpy

  let ctrl, close

  beforeEach(module('export.shared.cancelableDialog'))
  beforeEach(inject(function ($componentController) {
    close = spy()

    ctrl = $componentController('expCancelableDialog', null, {
      close: close
    })
  }))

  describe('constructor ()', function () {
    it('should not display confirmation options', function () {
      expect(ctrl.displayConfirmation).toBe(false)
    })
  })

  describe('cancel ()', function () {
    beforeEach(function () {
      ctrl.cancel()
    })

    it('should display confirmation options', function () {
      expect(ctrl.displayConfirmation).toBe(true)
    })
  })

  describe('confirm ()', function () {
    beforeEach(function () {
      ctrl.confirm()
    })

    it('should close the dialog', function () {
      expect(close).toHaveBeenCalled()
    })
  })

  describe('abort ()', function () {
    beforeEach(function () {
      ctrl.displayConfirmation = true
      ctrl.abort()
    })

    it('should hide confirmation options', function () {
      expect(ctrl.displayConfirmation).toBe(false)
    })
  })
})
