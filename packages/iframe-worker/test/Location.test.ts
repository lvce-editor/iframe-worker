import { beforeAll, expect, test } from '@jest/globals'
import * as Location from '../src/parts/Location/Location.ts'

const mockLocation = {
  host: 'example.com',
  origin: 'https://example.com',
  port: '443',
  protocol: 'https:',
}

beforeAll(() => {
  Object.assign(globalThis, { location: mockLocation })
})

test('getOrigin', () => {
  expect(Location.getOrigin()).toBe('https://example.com')
})

test('getHost', () => {
  expect(Location.getHost()).toBe('example.com')
})

test('getProtocol', () => {
  expect(Location.getProtocol()).toBe('https:')
})

test('getPort', () => {
  expect(Location.getPort()).toBe('443')
})

test('getPort - empty port', () => {
  mockLocation.port = ''
  expect(Location.getPort()).toBe('')
  mockLocation.port = '443' // restore original value
})

test('getHost - with port', () => {
  mockLocation.host = 'example.com:8080'
  expect(Location.getHost()).toBe('example.com:8080')
  mockLocation.host = 'example.com' // restore original value
})

test('getProtocol - http', () => {
  mockLocation.protocol = 'http:'
  expect(Location.getProtocol()).toBe('http:')
  mockLocation.protocol = 'https:' // restore original value
})
