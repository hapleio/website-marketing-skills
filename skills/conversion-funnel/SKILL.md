---
name: conversion-funnel
description: Defines what a conversion is for a website, maps a three-stage funnel (problem, solution, conversion) onto its pages, and turns each step into named macro and micro conversion events for Google Analytics and Google Ads. Use after marketing pages exist and before setting up analytics or ads tracking. Step 4 of the website marketing workflow.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
  workflow-step: "4"
---

# Conversion Funnel

Decide what a conversion is, map the funnel that leads to it, and make every step measurable. The output is the tracking plan that platform-setup configures.

## Inputs
- From usp-builder: USP and target customer.
- From keyword-planning: clusters (slices) and their intent.
- From marketing-content: pages and each page's one call to action.

## Operating rules
- Exactly one macro conversion: the action that earns money and that the founder would pay to cause. It is shared foundation for all slices.
- Micro conversions are leading signals, never business results. They belong to slices.
- Google Ads optimises on the macro conversion only. Weak signals train ads to chase easy actions instead of valuable customers.
- Every step must be measurable. A step nobody can track is cut or redefined.
- No invented conversion rates or benchmarks.

## Step 1: Define the macro conversion
Ask what action on the site directly leads to revenue: paid sign-up, booked call, quote request, purchase. Challenge vague answers like "engagement" or "traffic". Ask roughly what one macro conversion is worth, so spend can be judged later.

## Step 2: Map the three stages
| Stage | Purpose | Typical content | Example micro conversions |
| --- | --- | --- | --- |
| 1. Problem | Pose the problem, attract the right people | Lead magnet, guide, checklist, problem article | Lead magnet download, newsletter sign-up, scroll past 50% |
| 2. Solution | Show the product as the answer to those who engaged | Solution and comparison pages, case examples, demo video | Video play, pricing view, case example view, CTA click |
| 3. Conversion | Turn qualified interest into the macro conversion | Pricing, sign-up, booking or quote page | Form start, then the macro conversion |

Map each page to one stage by keyword intent: learning to stage 1, comparing to stage 2, buying to stage 3.

## Step 3: Choose micro conversions
Two or three per stage, no more. Each must show real progress toward the macro conversion. Cut vanity actions.

## Step 4: Name the events
Lowercase with underscores, for example lead_magnet_download, pricing_view, form_start, booking_complete. Record: event name, stage, slice ID, page or element that triggers it, macro or micro.

## Step 5: How success is read
- Funnel report: ordered steps from first visit to macro conversion, to see drop-off.
- The number that matters most: macro conversions per month, and cost per macro conversion once Ads runs.
- For each stage, the drop-off to investigate first.

## Output
Save to marketing/04-conversion-funnel.md; read inputs from the earlier files in marketing/ (folder layout: see marketing-slices).
- Macro conversion with its rough value.
- Funnel map: stages, pages, micro conversions.
- Event list for platform-setup: name, stage, slice ID, trigger, macro or micro.
- Open questions and assumptions to test.
