import { AbilityNames } from "./model.js"
import * as tables from "./tables.js"
import { StatBlock, Abilities, SavingThrows, modToAbilityScore } from "./model.js"
import * as model from "./model.js"
import { formatModScore, formatString } from "./components/utils.js"

export type SpellcastingInfo = {
  /** Spellcasting ability scores, best first (up to two). */
  abilities: string[]
  /** Matching spell save DCs. */
  dc: number[]
}

export function spellcastingInfo(sb: StatBlock): SpellcastingInfo {
  const role = tables.roles[sb.role]
  const abilities: string[] = []
  for (const priority of role.stat_priorities) {
    if (["int", "wis", "cha"].indexOf(priority) > -1) {
      abilities.push(priority)
    }
    if (abilities.length == 2) break
  }
  return { abilities, dc: sb.spell_dc ?? [] }
}

function savingThrows(s: SavingThrows): string {
  const result: string[] = []

  for (let i of s) {
    result.push(`${i[1]} ${formatModScore(i[0])}`)

    if (i[2]) {
      result.push(`${i[2]} ${formatModScore(i[0])}`)
    }
  }

  return result.join(", ")
}

function stats(s: Abilities): string {
  let result = ""

  // str
  for (let i of ["str", "dex", "con", "int", "wis", "cha"] as AbilityNames[]) {
    result += modToAbilityScore(s[i])
    result += ` (${formatModScore(s[i])}) `
  }

  return result
}

function properties(props: Partial<model.Properties>) {
  const results: string[] = []
  for (let key in props) {
    const t = formatString(key)
    const list = props[key as keyof model.Properties]
    if (list) {
      results.push(`${t}: ${list.map(formatString).join(", ")}`)
    }
  }

  return results.join("\n")
}

function spellcasting(sb: StatBlock): string {
  const { abilities, dc } = spellcastingInfo(sb)

  let results = ""
  if (abilities.length >= 2) {
    results += `The ${sb.name}'s spellcasting ability is \
${abilities[0]} (spell save DC ${dc[0] ?? "?"}) and \
${abilities[1]} (spell save DC ${dc[1] ?? "?"}).
`
  } else if (abilities.length == 1) {
    results += `The ${sb.name}'s spellcasting ability is \
${abilities[0]} (spell save DC ${dc[0] ?? "?"}).
`
  } else if (sb.spells.length > 0) {
    results += `The ${sb.name} casts spells without a spellcasting ability.
`
  } else {
    return results
  }

  const spells: string[][] = sb.spells.reduce((res: string[][], spell) => {
    if (res[spell.times]) {
      res[spell.times].push(spell.name)
      return res
    }
    res[spell.times] = [spell.name]
    return res
  }, [])

  for (let times in spells) {
    if (!spells[times]) continue

    if (times == "0") {
      results += "At will: "
    } else {
      results += `${times}/day each: `
    }
    results += spells[times].join(", ")
    results += ". "
  }

  // Spell effects: name, save DC and description for spells that carry any.
  const notable = sb.spells.filter((s) => s.description || s.dc || s.damage_type)
  if (notable.length > 0) {
    results += "\n"
    for (const s of notable) {
      results += spellEffect(sb, s) + "\n"
    }
  }

  return results
}

/**
 * One-line spell effect for the stat block: "Burning Hands. DC 17 INT save,
 * fire. <description>" — the DC is the creature's own score for the chosen
 * ability, which is what players must beat with their saving throw.
 */
function spellEffect(sb: StatBlock, spell: model.Spell): string {
  const bits: string[] = []
  const dc = model.entryDC(sb, spell.dc)
  if (dc !== undefined) {
    bits.push(`DC ${dc} ${spell.dc!.toUpperCase()} save`)
  }
  if (spell.damage_type) {
    bits.push(bits.length > 0 ? spell.damage_type : `${spell.damage_type} damage`)
  }
  let line = spell.name
  if (bits.length > 0) line += `. ${bits.join(", ")}.`
  if (spell.description) line += ` ${spell.description}`
  return line
}

function attacks(sb: StatBlock): string {
  let results = "Attacks\n"

  let hitModifier = 0
  let bestAbility: string = "str"
  for (let ability in sb.ability_modifiers) {
    const key = ability as AbilityNames
    if (sb.ability_modifiers[key] > hitModifier) {
      hitModifier = sb.ability_modifiers[key]
      bestAbility = ability
    }
  }

  if (sb.multiattacks && sb.multiattacks.length > 0) {
    const multiattackNames = sb.attacks.reduce((res: Record<string, string>, a) => {
      res[a.id] = a.name
      return res
    }, {})
    results += `Multiattack. ${sb.name} attacks `
    results += sb.multiattacks.map((a) => `${a.times} time${a.times > 1 ? "s" : ""} with ${multiattackNames[a.id]}`).join(", ")
    results += ".\n"
  }

  for (let attack of sb.attacks) {
    const dc = model.entryDC(sb, attack.dc)
    results += `${attack.name}. ${attack.description} Melee Attack: +${hitModifier} (${bestAbility}) to hit.\
Reach ${attack.reach} ft., one target.\
  Hit: ${model.attackDamage(attack).avg} (${attack.die_num}${attack.die} + ${attack.mod}) \
${formatString(attack.type)} damage.`
    if (dc !== undefined) {
      results += ` On a failed ${attack.dc!.toUpperCase()} save the target takes the effect (DC ${dc}).`
    }
    results += "\n"
  } // FIXME Melee/Reach, # targets

  return results
}

export function pdfStatblock(sb: StatBlock): string {
  let result = `
${sb.name}
${sb.size} ${sb.category} ${sb.alignment}
Armor Class ${sb.armor_class}
Hit Points ${sb.hit_points} (${sb.hit_die[0]}${sb.hit_die[1]} + ${sb.hit_die[2]})
Speed ${sb.speed} ft.
    STR
  DEX
  CON
  INT
  WIS
  CHA
${stats(sb.ability_modifiers)}
Saving Throws: ${savingThrows(sb.saving_throws)}
${properties(sb.properties)}
Challenge ${sb.challenge_rating} (${sb.experience} XP)
${spellcasting(sb)}
${attacks(sb)}
  `

  return result
}
