import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Dashboard() {
  // Placeholder data (replace with API later)
  const riskLevel = "Medium";
  const nutrientSummary = {
    calories: 1200,
    protein: 55,
    iron: 30,
    vitaminD: 10,
  };

  const alerts = [
    {
      id: 1,
      disease: "Dengue",
      severity: "High",
      summary: "Increase in local mosquito-borne cases.",
    },
    {
      id: 2,
      disease: "Influenza",
      severity: "Medium",
      summary: "Circulating seasonal flu activity.",
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>

      {/* Header */}
      <Text style={styles.title}>Public Health Dashboard</Text>
      <Text style={styles.subtitle}>Your community health at a glance</Text>

      {/* Risk Level */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Local Health Risk</Text>
        <Text style={[styles.riskText, getRiskStyle(riskLevel)]}>
          {riskLevel}
        </Text>
        <Text style={styles.lastUpdated}>Last updated: 12 mins ago</Text>
      </View>

      {/* Nutrient Overview */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Nutrients</Text>

        <View style={styles.row}>
          <StatBlock label="Calories" value={`${nutrientSummary.calories}`} />
          <StatBlock label="Protein" value={`${nutrientSummary.protein}g`} />
        </View>
        <View style={styles.row}>
          <StatBlock label="Iron" value={`${nutrientSummary.iron}mg`} />
          <StatBlock label="Vitamin D" value={`${nutrientSummary.vitaminD}µg`} />
        </View>

        <Link href="/nutrients" style={styles.link}>
          View Full Nutrient Breakdown →
        </Link>
      </View>

      {/* Disease Alerts */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Disease Alerts</Text>

        {alerts.map((a) => (
          <View key={a.id} style={styles.alertCard}>
            <View style={styles.alertLeft}>
              <Text style={styles.alertDisease}>{a.disease}</Text>
              <Text style={styles.alertSummary}>{a.summary}</Text>
            </View>
            <Text style={[styles.alertSeverity, getSeverityStyle(a.severity)]}>
              {a.severity}
            </Text>
          </View>
        ))}

        <Link href="/alerts" style={styles.link}>
          See All Alerts →
        </Link>
      </View>

      {/* Tips */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Health Tips</Text>

        <Text style={styles.tip}>• Stay hydrated — 2–3L/day recommended.</Text>
        <Text style={styles.tip}>• Use mosquito repellent outdoors.</Text>
        <Text style={styles.tip}>• Wash hands regularly with soap.</Text>

        <Link href="/tips" style={styles.link}>
          More Tips →
        </Link>
      </View>
    </ScrollView>
  );
}

/* COMPONENTS */
function StatBlock({ label, value }) {
  return (
    <View style={styles.statBlock}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

/* STYLE HELPERS */
function getRiskStyle(level) {
  if (level === "Low") return { color: "#2ecc71" };
  if (level === "Medium") return { color: "#f1c40f" };
  return { color: "#e74c3c" };
}

function getSeverityStyle(sev) {
  if (sev === "Low") return { color: "#2ecc71" };
  if (sev === "Medium") return { color: "#f1c40f" };
  return { color: "#e74c3c" };
}

/* STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f9fa",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  riskText: {
    fontSize: 32,
    fontWeight: "700",
  },
  lastUpdated: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statBlock: {
    width: "48%",
    backgroundColor: "#f1f7ff",
    padding: 12,
    borderRadius: 12,
  },
  statLabel: {
    fontSize: 12,
    color: "#555",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  alertCard: {
    backgroundColor: "#f9fcff",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  alertDisease: {
    fontSize: 16,
    fontWeight: "600",
  },
  alertSummary: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
    width: 180,
  },
  alertSeverity: {
    fontSize: 16,
    fontWeight: "700",
  },
  link: {
    marginTop: 12,
    fontWeight: "600",
    color: "#2980b9",
  },
  tip: {
    fontSize: 14,
    marginBottom: 6,
  },
});