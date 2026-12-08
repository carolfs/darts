# Exploratory analysis: comparison with the control condition of
# Hayes & Wedell (2023, Experiment 1)
#
# Our no-leagues condition ("darts") vs their control condition ("abstract"),
# transfer-test (lightning-match) data.

library(rstanarm)
options(mc.cores = parallel::detectCores())


# --- Data and exclusions -----------------------------------------------------

expdata <- read.csv("data_noleagues_abstract.csv", stringsAsFactors = TRUE)

# Pre-registered criterion, applied to both samples: exclude participants who
# chose the better option on 11 or fewer of the 16 within-league test trials
participants_to_exclude <- expdata %>%
  filter(league_distance == 0, trial_type == "test") %>%
  group_by(participant) %>%
  summarise(chose_best_sum = sum(chose_best, na.rm = TRUE), .groups = "drop") %>%
  filter(chose_best_sum <= 11) %>%
  pull(participant)

expdata <- expdata %>%
  filter(!participant %in% participants_to_exclude)

# Transfer test (lightning matches). droplevels() removes unused factor
# levels; contrasts are set afterwards because droplevels() resets them.
test_data <- expdata %>%
  filter(trial_type == "test") %>%
  droplevels()

contrasts(test_data$condition) <- contr.sum
contrasts(test_data$options)   <- contr.sum

# --- Model -------------------------------------------------------------------

# Fixed effects and priors as in Model 1. Random effects: a random intercept
# per participant plus an independent random effect of each pair per
# participant, each with its own SD, and no correlations among them. The pair
# effects use one 0/1 indicator per pair (not the sum-to-zero contrasts), so
# that every pair is treated alike.
D_opt <- model.matrix(~ 0 + options, data = test_data)
colnames(D_opt) <- paste0("d_", levels(test_data$options))
test_data <- cbind(test_data, D_opt)

re_terms <- paste0("(0 + ", colnames(D_opt), " | participant)", collapse = " + ")
f_uncor  <- as.formula(paste(
  "chose_best ~ options * condition + (1 | participant) +", re_terms))

m1 <- stan_glmer(
  f_uncor,
  data = test_data, family = binomial(link = "logit"),
  prior = normal(0, 2.5, autoscale = FALSE),
  iter = 32000, chains = 4, adapt_delta = 0.99, refresh = 10)
saveRDS(m1, "m1_abstract.dat")

# Convergence diagnostics
s <- summary(m1)
max(s[, "Rhat"]); min(s[, "n_eff"])
rstan::get_num_divergent(m1$stanfit)
rstan::get_num_max_treedepth(m1$stanfit)

# Fixed effects
print(summary(m1, pars = "beta", probs = c(.025, .5, .975)), digits = 4)

